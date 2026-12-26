# Audit Ledger, Reconcile, and Safe Issue Filing

Keep cross-run audit memory lightweight, team-shared, and out of Git so periodic 24-48h runs do not re-flag settled tradeoffs.

## Audit Ledger Store

Use the repository's native tracker (for example, a pinned `[audit-ledger]` thread on its workspace board, or a single pinned tracking issue via `mk-issue-tracker`) rather than committing per-run audit plans into Git.

Keep each ledger update to three compact blocks:

1. **Cursor**
   - `last_audited_sha`: short commit SHA
   - `date`: UTC date
   - `covered`: lenses/areas audited and any skipped areas
2. **Tracked / Deferred (do not re-file)**
   - `<issue or thread #id>`: 1-line scope and unblock condition
3. **Settled / Rejected Tradeoffs**
   - `(<surface>, <claim>, <1-line rationale>, revisit-when: <trigger>, sha: <short-sha>)`

## Reconcile Mode (`mk-improve reconcile`)

1. Read the latest audit ledger entry, open PRs (`gh pr list`), open issues, and commits since `last_audited_sha`.
2. For each prior Wave A / Wave B finding:
   - Verify whether a merged commit resolved it; retire resolved items.
   - Refresh drifted `file:line` references on still-open items.
   - Surface newly unblocked Wave B items whose gate cleared.
3. Add newly accepted by-design rejections from the latest audit to the Settled / Rejected Tradeoffs block with explicit `revisit-when` triggers.
4. Post the updated compact ledger entry once approved (or directly when running `reconcile`).

## Public-Repo Safety Check Before Filing Security Issues

Before creating a GitHub issue for any security finding:

1. Check repository visibility: `gh repo view --json visibility -q .visibility`.
2. If the repository is `PUBLIC`, never post exploit reproducers, unpatched vulnerability details, or host specifics in a public GitHub issue. Track them privately until patched.
