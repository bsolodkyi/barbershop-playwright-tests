import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

import ts from 'typescript';

const env = { ...process.env };
delete env.E2E_PREVIEW;
delete env.E2E_LOCAL_RESET_SCRIPT;
delete env.TEST_TAG;
const report = JSON.parse(
  execFileSync(
    process.execPath,
    [
      'node_modules/@playwright/test/cli.js',
      'test',
      '--list',
      '--reporter=json',
    ],
    { encoding: 'utf8', env },
  ),
);

function stepTitle(expression) {
  if (ts.isStringLiteralLike(expression)) return expression.text;
  if (ts.isTemplateExpression(expression)) {
    return (
      expression.head.text +
      expression.templateSpans.map((span) => `…${span.literal.text}`).join('')
    );
  }
  return 'Step title resolved at runtime';
}

function getSteps(body) {
  const steps = [];

  function visit(node, conditional = false) {
    if (ts.isIfStatement(node)) {
      visit(node.expression, conditional);
      visit(node.thenStatement, true);
      if (node.elseStatement) visit(node.elseStatement, true);
      return;
    }

    if (
      ts.isCallExpression(node) &&
      /^test\.step(?:\.skip)?$/.test(node.expression.getText())
    ) {
      const title = node.arguments[0];
      if (title) steps.push({ title: stepTitle(title), conditional });
    }
    ts.forEachChild(node, (child) => visit(child, conditional));
  }

  visit(body);
  return steps;
}

const stepsByFile = new Map();

function specSteps(file, line, column) {
  if (!stepsByFile.has(file)) {
    const source = ts.createSourceFile(
      file,
      readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );
    const stepsByLocation = new Map();

    function visit(node) {
      if (
        ts.isCallExpression(node) &&
        /^test(?:\.(?:only|skip|fixme|fail))?$/.test(node.expression.getText())
      ) {
        const callback = node.arguments.find(
          (argument) =>
            ts.isArrowFunction(argument) || ts.isFunctionExpression(argument),
        );
        if (callback) {
          const location = source.getLineAndCharacterOfPosition(
            node.getStart(source),
          );
          stepsByLocation.set(
            `${location.line + 1}:${location.character + 1}`,
            getSteps(callback.body),
          );
        }
      }
      ts.forEachChild(node, visit);
    }

    visit(source);
    stepsByFile.set(file, stepsByLocation);
  }
  return stepsByFile.get(file).get(`${line}:${column}`) ?? [];
}

function* collect(suite, parents = []) {
  for (const spec of suite.specs) {
    const file = `tests/${spec.file}`;
    yield {
      title: spec.title,
      suite: parents.join(' › '),
      file,
      line: spec.line,
      tags: spec.tags,
      profiles: spec.tests.map((test) => test.projectName),
      steps: specSteps(file, spec.line, spec.column),
    };
  }
  for (const child of suite.suites ?? []) {
    yield* collect(child, [...parents, child.title]);
  }
}

const tests = report.suites.flatMap((file) => [...collect(file)]);
if (!tests.length) throw new Error('No Playwright tests were collected.');
writeFileSync(
  new URL('catalog.json', import.meta.url),
  JSON.stringify({
    source:
      process.env.GITHUB_REPOSITORY && process.env.GITHUB_SHA
        ? `https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${process.env.GITHUB_SHA}/`
        : null,
    tests,
  }),
);
