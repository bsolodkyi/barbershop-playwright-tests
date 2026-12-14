# cabinet.74 automation | TypeScript + Playwright

[![Checks](https://github.com/Fredd1337/barbershop-playwright-tests/actions/workflows/checks.yml/badge.svg)](https://github.com/Fredd1337/barbershop-playwright-tests/actions/workflows/checks.yml)

A QA automation portfolio covering public appointment booking and staff workflows. The [Python + pytest suite](https://github.com/Fredd1337/barbershop-pytest-tests) covers the same cases against the same application.

Explore the application on Cloudflare preview. [Public website](https://cabinet74-preview.barbershop-project.workers.dev/) · [Admin login](https://cabinet74-preview.barbershop-project.workers.dev/admin/login)

[Browse the test catalog](https://bsolodkyi.github.io/barbershop-playwright-tests/) to see the scenarios and their steps.

For project context, coding rules, and development workflows for Codex and Claude Code, see the [AI agent guide](docs/ai-agents/README.md).

## Start with the code

- [Booking UI specs](tests/ui/booking/appointment.spec.ts) and [booking API specs](tests/api/booking/booking.spec.ts) read as named business steps with Playwright's `test.step`.
- [UI flows](flows/ui/booking) coordinate page actions and assertions. The [API flow](flows/api/booking/bookingApi.flow.ts) runs HTTP scenarios and prepares appointments through the [booking model](api-methods/booking/bookingModel.ts).
- Specs import the matching [API fixture index](fixtures/booking/api/index.fixtures.ts) or [UI fixture index](fixtures/booking/ui/index.fixtures.ts). The UI index extends the API index. Only UI fixtures depend on a browser page.
- [Page Objects](pages/ui/booking) keep fixed locators in constructors and use reusable [components](components/ui). [Booking helpers](helpers/booking) handle dates, and [UI helpers](helpers/ui) check for overflow. [Constants](constants) identify the seeded catalog, and [test data](test-data) defines scenario values and creates synthetic contacts.
- [Playwright configuration](playwright.config.ts) registers one HTTP-only project and three [browser projects](config/ui/projects.ts). It writes HTML and JUnit reports.

## Coverage

### Booking workflows

| Case   | What the test verifies                                                                                                                                                         | HTTP API | Desktop Chromium | WebKit 393 × 852 | WebKit 440 × 956 |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------: | :--------------: | :--------------: | :--------------: |
| Q01-01 | Customer books through the public form. Admin finds the appointment in the calendar, reschedules it, and cancels it. Availability releases the correct slot after each change. |          |        ✓         |        ✓         |        ✓         |
| Q01-02 | Guests are redirected to login. A barber can view their own appointment without customer contacts and receives a 404 for another barber’s appointment.                         |          |        ✓         |        ✓         |        ✓         |
| Q01-03 | Two simultaneous requests for the first available slot yield one confirmation and one conflict. The reserved slot disappears from availability.                                |    ✓     |                  |                  |                  |
| Q01-04 | A service can finish at the start of a break. A booking that overlaps that break is rejected.                                                                                  |    ✓     |                  |                  |                  |
| Q01-05 | Availability rejects malformed dates. Availability and reservation both reject past dates.                                                                                     |    ✓     |                  |                  |                  |

### UI smoke suite

| Area                           | What the tests verify                                                                                                                                          | Isolated environment           | Hosted preview |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | -------------- |
| Public website                 | Home, services, barbers, reviews, and booking render their expected headings, controls, and links.                                                             | Chromium and both WebKit sizes | Chromium       |
| Staff sign-in and guest access | The login form renders and opening `/admin` as a guest leads to staff sign-in.                                                                                 | Chromium and both WebKit sizes | Chromium       |
| Authenticated admin            | Calendar, overview, catalog, services, barbers, schedule, gallery, moderation, appointments, and client history render their key controls with synthetic data. | Chromium and both WebKit sizes |                |
| Review invitations             | The review form renders and the legacy invitation URL redirects to it.                                                                                         | Chromium and both WebKit sizes |                |

The suite checks for horizontal page overflow. The full matrix runs **36 test executions** on a disposable database across HTTP API, Chromium, and WebKit at 393 × 852 and 440 × 956. The [hosted preview job](#smoke-test-the-hosted-preview) runs **7 read-only smoke tests** in Chromium.

## Test environment

Use a local test instance of cabinet.74 with a fresh PostgreSQL database and synthetic data. The application repository is private. The public repository runs the selected tests against a pinned [public application snapshot](https://github.com/bsolodkyi/barbershop-portfolio/tree/f75e4114ece28017a4b2e96e6f613156e3024d09) with disposable PostgreSQL and synthetic data. It can also run read-only smoke tests on the hosted preview.

- HTTP origin in `E2E_BASE_URL` (default `http://localhost:3100`)
- Credentials in `BOOKING_DEMO_ADMIN_EMAIL`, `BOOKING_DEMO_ADMIN_PASSWORD`, `BOOKING_DEMO_BARBER_EMAIL`, and `BOOKING_DEMO_BARBER_PASSWORD`
- Active location ID 101 in `Europe/Kyiv` and active 45-minute service ID 101 named `Test Haircut`
- Two active barbers at the location. ID 101 is `Test Barber One` and ID 102 is `Test Barber Two`. The BARBER account is linked to ID 101.
- Both barbers work Monday–Friday, 10:00–13:00 and 14:00–18:00, with 15-minute slot steps. Keep external calendars disconnected.

The suite generates synthetic customer data and starts each browser profile on a different Monday. Failed tests can retry twice. Booking fixtures use Tuesday on the first retry and Wednesday on the second, so appointments created by earlier attempts stay outside the new attempt's date. Start with a fresh database for each full run. The cabinet.74 VS Code workspace prepares a fresh disposable database when running its test tasks, and the Playwright extension can reset it before each run through global setup.

## Smoke test the hosted preview

The **Browser smoke against Cloudflare preview** job runs Chromium after pushes to `main` and manual runs with `target: preview`. To run smoke tests with the pinned Playwright Docker image, select `target: preview` and `browser_setup: image` in **Checks → Run workflow**. The job checks public pages, the staff login screen, and the guest redirect with read-only browser traffic. Reports are attached to the Actions run.

```sh
npm run test:preview
```

## Run locally

Requirements are Node.js 22.13+, npm, and the seeded instance described above. Export the URL and credentials in the shell.

```sh
npm ci
npx playwright install chromium webkit
npm run check
npm test -- --list
npm test
```

For API coverage without browser binaries, run `npm test -- --project=api` after `npm ci`.

On a fresh Linux machine, add `--with-deps` to the browser install command. For a targeted run against a fresh database, use `npm test -- --project=webkit-393 --grep Q01-01`.

Open the HTML report with `npm run report`. JUnit XML is saved to `test-results/junit.xml`. Failed browser tests retain traces and screenshots. Open a trace with `npx playwright show-trace path/to/trace.zip`.

## Run by tag in GitHub Actions

Open **Actions → Checks → Run workflow** in this repository. Leave `target: isolated` selected and choose `tag: all`, `ui`, `api`, or `smoke`. Reports are attached to the run as `isolated-test-reports`. The `preview` target runs the read-only public smoke suite.

Use `TEST_TAG=ui npm test` locally to run by tag.

## Test catalog

The [test catalog](https://bsolodkyi.github.io/barbershop-playwright-tests/) lists collected tests, declared Playwright steps, tags, profiles, and source files on one page. Steps are read from the specs during collection, so the catalog can be generated without running the tests. It rebuilds on every push to `main`, including merges. The repository's Pages source is **GitHub Actions**.

To preview locally, generate the inventory and serve the folder over HTTP, then open `http://localhost:8000`.

```sh
npm run catalog:generate
python3 -m http.server 8000 --directory docs/test-catalog
```
