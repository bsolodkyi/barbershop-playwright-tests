# Coding rules

## Scenario and layer ownership

- Keep the spec focused on business intent, relevant setup, and observable outcomes. Preserve case IDs shared with the companion suite.
- Put locators in page objects or components. Prefer scoped roles, labels, and existing test IDs. Use exact Ukrainian labels where their accessible names matter.
- Put reusable orchestration and assertions in flows, HTTP calls and response decoding in API models, and synthetic scenario values in test data. Construct the objects in fixtures.
- Wait for the relevant user-visible state or network response. Fixed sleeps make the scenario slower without proving that the state is ready.

## Stack conventions

- Import the extended `test` through the [booking API index](../../fixtures/booking/api/index.fixtures.ts), [booking UI index](../../fixtures/booking/ui/index.fixtures.ts), or the relevant [smoke fixtures](../../fixtures/smoke/ui). The booking UI index extends the API test and uses its injected model.
- Keep API fixture dependencies browser-free. Use [the fixture typing helpers](../../fixtures/shared/fixtureTypes.ts) for fixture maps and [booking types](../../types/booking.ts) for shared domain shapes.
- Wrap business actions and assertions, including relevant setup, in named `test.step` calls. The catalog reads declared step labels from specs.
- Keep fixed locators in readonly fields initialized in page constructors. Follow strict TypeScript, `@/` imports, ESLint, and Prettier.

## Reliability and tags

- Use the [booking date helper](../../helpers/booking/time.ts) and preserve the existing profile or viewport and retry offsets. Reusing a reserved slot across attempts can create a conflict the application is meant to reject.
- Reuse seeded roles and synthetic contacts. Keep role checks, response status, and the observable difference in slot availability specific to the contract.
- Use native tags `@api`, `@ui`, and `@smoke`. The [Playwright config](../../playwright.config.ts) implements `TEST_TAG`. When adding a selectable tag, update its runner selection and [Checks workflow](../../.github/workflows/checks.yml) together.
- Update the README coverage table when the business intent or supported profile changes.
