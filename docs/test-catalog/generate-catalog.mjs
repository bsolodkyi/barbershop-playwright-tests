import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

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

function* collect(suite, parents = []) {
  for (const spec of suite.specs) {
    yield {
      title: [...parents, spec.title].join(' › '),
      file: `tests/${spec.file}`,
      line: spec.line,
      tags: spec.tags,
      profiles: spec.tests.map((test) => test.projectName),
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
