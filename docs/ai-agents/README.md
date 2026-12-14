# AI agent guide

Open the repository root when working on the cabinet.74 TypeScript + Playwright Test suite.

- [Project context](project-context.md) maps scenarios, framework layers, and environments.
- [Coding rules](coding-rules.md) explains test conventions and fixture boundaries.
- [Verification and failure investigation](verification.md) provides commands and a method for interpreting failures.

## Development and review

The [development workflow](workflow.md) keeps all five roles in one file. [AGENTS.md](../../AGENTS.md) is the shared entrypoint for Codex. [CLAUDE.md](../../CLAUDE.md) imports it for Claude Code. Describe the task in chat and the agent follows the relevant section.

“Add coverage for a booking conflict” uses the full branch-to-PR workflow. “Review this fixture change” uses the reviewer. “Reproduce Q01-01 on WebKit at 393 px” uses the tester.

For implementation, the agent creates the branch, runs local and CI checks, and shares the PR for review. The user explicitly requests the merge into `main` when ready.
