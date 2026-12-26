# Cleanup Playbook

Use this playbook for `cleanup <kind> <path>`: remove or simplify existing code without changing behavior. `deep` looks for defects across the codebase; `cleanup` takes one kind of waste in one area from candidate to merged removal.

## 1. Scope One Kind

Pick one kind per run: dead code (including unused exports), duplicate logic, pass-through wrappers, stale flags or compatibility shims, unused dependencies, or a misplaced responsibility. If the request names no kind or path, spend one read-only pass on the candidates, recommend the kind and area with the clearest payoff, and continue there. In a large area, judge about 25 candidates per run, those with no callers at all first, and report how many you left out.

Record `HEAD`. List the files in open PRs with `gh pr list --limit 200 --json number,isDraft,updatedAt,files`, and report any candidate in them as held, with the PR number.

## 2. Find Candidates

- **TypeScript and JavaScript:** load `fallow` and use its task cheat sheet. Install dependencies first so the pinned version runs. In a workspace, add `--include-entry-exports`: without it, everything a package exports counts as used. A trace also counts re-exports and tests as use, so confirm with text search.
- **Other languages:** use the repository's own compiler, linter, and dead-code checks, then text search.
- **Misplaced responsibilities:** follow one responsibility through its owner, callers, and tests. Files that repeatedly change together in Git are good starting points.

## 3. Judge Each Candidate

Tool output is a lead, not permission to delete. For each candidate:

1. **Ask why it is unused.** An ignored result or an uncalled check can be the only sign of a bug. Report it as a defect and leave it in place.
2. **Look for callers the tools cannot see.** Search the whole repository by name, including strings, config, scripts, CI, docs, and generated code. Check entry points, dynamic imports, reflection, stored data, scheduled jobs, and published APIs. For a library or CLI, no caller in the repository proves nothing about its users.
3. **Separate dead code from test support.** Code that only tests call is dead when production does the same job another way; point those tests at the production path. Keep helpers that exist to observe or set up a test.
4. **Name the gain.** Say what a reader or maintainer no longer has to deal with, such as a second way to do the same thing or a limit nothing enforces. Skip trivial edits, such as dropping only the `export` or `pub` keyword.
5. **Keep duplicates that change for different reasons.** Merge only copies that must always change together.

Drop every candidate you cannot prove, with a 1-line reason. "Nothing worth changing" is a successful result.

## 4. Report and Stop

List each target with its `file:line`, evidence, gain, and the check that will prove behavior stayed the same. Include code that becomes dead once a target goes. Put suspected bugs, public contract changes, held candidates, and rejected candidates in separate lists. Then wait for approval, unless Maurice explicitly asked you to make the changes as well; the word "cleanup" alone does not. That approval covers proven targets only, never a public contract change.

## 5. Change Only Approved Targets

1. **Pin behavior first.** Name an existing test that fails when the behavior breaks. If none exists, add one at the caller boundary after reading [test-quality.md](test-quality.md). Type checks and lint are not a pin. Code with no callers needs the evidence from section 3 instead.
2. **Finish the move.** Update callers and delete the old path in the same PR. Leave no alias, re-export, or shim behind.
3. **Keep the PR to one reversible outcome.** Do not add features, abstractions, docs, type annotations, or error handling.
4. **Keep the guardrails.** Do not weaken a test, suppress a finding, widen a boundary rule, or raise a threshold to get a pass. Delete a test only with the behavior it covers, or name the test that still covers it.
5. **Stop after one pass.** Do not search for more once the approved targets are done.

## 6. Verify

Run the repository's full documented gate. Compare the public surface before and after. Then give a fresh reviewer the diff and one question: what behavior changed? Drop any target whose answer is not "none".

When the same waste keeps returning, propose a `fallow` rule or an existing lint or CI check (load `mk-optimistic-pragmatism` first) instead of another cleanup.
