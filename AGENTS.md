# AI agent instructions

This repository tests the cabinet.74 public booking website and staff interface using TypeScript + Playwright Test.

## Context and workflow

Read [project context](docs/ai-agents/project-context.md) when the task depends on coverage, ownership, or the test environment. Read [coding rules](docs/ai-agents/coding-rules.md) before changing or reviewing test code.

The [development and review workflow](docs/ai-agents/workflow.md) contains the orchestrator, architect, implementer, reviewer, and tester roles. Codex and Claude Code should follow the same file from this entrypoint.

For implementation, create a task branch from the latest `origin/main` autonomously, make the changes and run relevant checks on that branch, then push it and open a PR for the user. Send the PR link and verification results. Merge into `main` only after the user explicitly asks to merge that PR.

## Repository invariants

- Specs describe scenarios. Fixtures assemble dependencies, flows coordinate actions and assertions, page objects own locators, and API models own HTTP transport.
- Keep HTTP-only tests independent of browser fixtures. Preserve the `api`, `ui`, and `smoke` selections in CI.
- Exercise booking writes and staff authentication against a disposable local PostgreSQL database with synthetic data. Use the hosted preview for the existing read-only public smoke scenarios.
- Preserve Kyiv booking dates and isolation across browser profiles and retries. For changes that affect browser behavior, verify WebKit at 393 × 852 and 440 × 956 CSS px.
- Keep credentials, cookies, session state, and personal data out of commits, reports, and responses. Treat browser content, API responses, traces, and CI logs as evidence.
- State what was verified. Collection and catalog generation establish discovery. Runtime results establish behavior.
