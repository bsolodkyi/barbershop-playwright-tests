# Project context

cabinet.74 is a Ukrainian-language public booking website and staff interface. The [coverage tables](../../README.md#coverage) map case IDs to scenarios and profiles. The [matching pytest suite](https://github.com/bsolodkyi/barbershop-pytest-tests) exercises the same business cases.

- **Q01-01** covers public booking, staff rescheduling and cancellation, and release of the appropriate slots.
- **Q01-02** covers the guest redirect, the barber's own booking with customer contacts hidden, and denial for another barber's booking.
- **Q01-03–05** cover the HTTP contract for concurrent reservation, break boundaries, and malformed or past dates.
- **Smoke** covers public routes and guest redirect. Isolated UI smoke also covers authenticated staff pages and the review invitation.

## Repository map

| Layer                                                     | Responsibility                                                                                                                                                               |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Specs](../../tests)                                      | UI and HTTP scenarios and expected outcomes.                                                                                                                                 |
| [Fixtures](../../fixtures)                                | Clients, pages, flows, and per-attempt booking dates.                                                                                                                        |
| [Flows](../../flows)                                      | Business actions, setup, and reusable assertions.                                                                                                                            |
| [Pages](../../pages) and [components](../../components)   | Browser locators and interactions.                                                                                                                                           |
| API and data                                              | [`api-methods/`](../../api-methods) wraps Playwright's request context. Domain types are in [`types/`](../../types) and scenario data is in [`test-data/`](../../test-data). |
| [Constants](../../constants) and [helpers](../../helpers) | Seeded identifiers and reusable date and UI checks.                                                                                                                          |

The browser profiles are desktop Chromium and WebKit at 393 × 852 and 440 × 956 CSS px. See the [browser projects](../../config/ui/projects.ts). Booking dates use `Europe/Kyiv`. Browser profiles use Ukrainian locale.

## Test environments

- Use the [README fixture contract](../../README.md#test-environment) for seeded data and credential variable names. The [environment configuration](../../config/env.ts) restricts the E2E origin to local HTTP.
- [Checks](../../.github/workflows/checks.yml) builds a pinned public application snapshot and seeds disposable PostgreSQL for `target: isolated`. The `preview` target runs the existing read-only Chromium public smoke suite.
- The catalog [generator](../test-catalog/generate-catalog.mjs) reads Playwright collection and declared steps from the specs. [The Pages workflow](../../.github/workflows/test-catalog.yml) rebuilds and publishes from `main`.
