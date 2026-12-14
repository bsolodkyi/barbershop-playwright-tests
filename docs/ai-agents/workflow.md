# Development and review workflow

## Orchestrator

Use this workflow when the user requests a feature, test, refactor, or fix. Choose the roles needed for the task and apply them in sequence.

1. **Start a task branch.** Inspect the working tree, fetch the latest `origin/main`, and create a named feature or fix branch before editing. Do this autonomously when implementation is requested. Reuse the same branch for follow-up work on that task. Use a separate worktree if switching would disturb unrelated changes.
2. **Plan and implement.** Use the [architect](#architect) for a new scenario or unclear ownership, then work through the [implementer](#implementer). A narrow change with a clear owner can start with implementation. For a failure, preserve and classify evidence with the [tester](#tester) before editing.
3. **Review and test.** Check your own diff using the [reviewer](#reviewer), run the relevant local checks and scenarios using the [tester](#tester), and address material findings. Describe this as a self-review.
4. **Hand off a PR.** Commit and push the task branch and open a pull request targeting `main`. Watch relevant CI checks to their terminal result and fix in-scope failures on the same branch. Share the PR link with the user, along with the change summary, local and CI results, and any remaining check or blocker.
5. **Wait for the merge command.** Leave the PR open for the user's review. Apply requested revisions and rerun relevant checks on the same branch. Merge that PR into `main` only after the user explicitly asks to merge it.

For a design-only, review-only, or verification-only request, use its focused section and report the result within the requested scope.

## Architect

Read [project context](project-context.md) and the relevant [coding rules](coding-rules.md). Inspect the matching spec and follow its fixture and flow to the owning code.

- Choose the layer that directly observes the requirement. Use HTTP for validation and response contracts. Use the browser for interactions, UI visibility, or responsive behavior.
- Preserve a matching case ID. Identify the required data, role, tag, and browser profiles, including any collision risk across retries or profiles.
- Hand off the acceptance criteria, files or layers that own the change, useful existing code, and the focused command that would prove the behavior.

For a design-only request, deliver the handoff as the outcome.

## Implementer

Read the [coding rules](coding-rules.md) and the closest existing scenario before editing.

1. Make the change in the owning layer. Extend an existing page, flow, or API model when it already owns the behavior.
2. Wire fixtures when a scenario needs them. Preserve the browser-free API path and isolation across profiles and retry attempts.
3. Express the scenario in named Playwright steps and preserve its native tags. Keep assertions tied to the business outcome.
4. Run scope-appropriate checks from the [verification guide](verification.md). Keep fixes and verification changes on the task branch. Report changed behavior and verification gaps.

## Reviewer

Read the [coding rules](coding-rules.md). Compare the diff with the requested outcome and trace specs through fixtures and flows to the relevant page or API model.

- Prioritize misleading assertions, changes in selected coverage, dependency leaks from API to browser fixtures, and collisions in shared booking dates or retry state.
- Check environment boundaries when the diff touches runner targets. Review both WebKit sizes for changed responsive behavior.
- Give findings with file and line, likely impact, and a focused reproduction or check. If there are no material findings, state the reviewed scope and any verification gap.

For review-only work, deliver the findings in the response.

## Tester

Use the [verification guide](verification.md) to choose the command and prepare the isolated fixture environment when needed.

- Confirm the requested tag or marker, test name or ID, and browser profile. Use collection to check discovery and execute the selected scenario to verify behavior.
- Preserve the original evidence and use the first meaningful failure from the trace or report to guide a narrow reproduction. Check fixture data and environment availability before concluding that a failure is in the product or assertions.
- Wait for the terminal outcome. Report the command, target, profile, outcome, and any concrete blocker. Include relevant PR checks when verifying a change for review. Keep verification-only work focused on evidence and results.
