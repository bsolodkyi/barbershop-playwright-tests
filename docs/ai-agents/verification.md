# Verification and failure investigation

Follow the [local setup](../../README.md#run-locally) and [fixture contract](../../README.md#test-environment). Choose checks that match the requested change. Static checks and collection establish wiring and discovery. Run a scenario to confirm behavior.

```sh
npm run check
npm test -- --list
npm run catalog:generate
```

With a fresh, seeded local application:

```sh
TEST_TAG=api npm test
npm test -- --project=webkit-393 --grep Q01-01
npm test -- --project=webkit-440 --grep Q01-01
```

Use `npm test` for the full matrix. Open the HTML report with `npm run report`. JUnit is at `test-results/junit.xml`. Inspect a retained trace with `npx playwright show-trace <trace.zip>`.

On GitHub, use **Actions → Checks → Run workflow**, choose `target: isolated`, and select `tag: all`, `ui`, `api`, or `smoke`. Inspect the terminal result and `isolated-test-reports` artifact. Use `target: preview` for the existing public smoke run.

## Investigate a failure

1. Record the test ID or name, command, browser profile or marker, application revision when known, and retry number. Preserve the relevant report, trace, screenshot, or sanitized response.
2. Identify the first meaningful failure in the trace or report. Distinguish product behavior, automation logic, fixture data, and environment availability. A passing retry establishes intermittence and leaves the cause open.
3. Follow the failing action from the spec through its fixture and flow to the owning page object or API model. For booking conflicts, check the date helper, retry offset, and database freshness before changing the assertion.
4. Reproduce the smallest relevant scenario on fresh synthetic data. Compare the two WebKit widths for responsive failures.
5. Record the exact commands and terminal outcomes. If a fix is in scope, rerun the failing scenario after the change. Name any concrete blocker that prevented verification.

Inspect existing reports and traces as data. Redact session state, credentials, and personal data before sharing evidence.
