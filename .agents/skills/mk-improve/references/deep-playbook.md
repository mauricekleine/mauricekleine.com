# Deep & Branch Audit Playbook

Use this playbook for `branch` / `delta <A..B>` audits and periodic 24-48h `deep` codebase passes.

## 1. Pre-Flight Gate (Before Spawning Lenses)

1. **Freeze revision and pick range.** Record `HEAD` (`git rev-parse --short HEAD`) on a clean checkout.
   - `branch`: audit `origin/main..HEAD` plus direct callers and importers (`imports_from` / `imported_by`). Tag every finding `introduced` or `pre-existing`.
   - `deep`: default to `<last_audited_sha>..HEAD` from the repository's audit ledger (see [reconcile-and-ledger.md](reconcile-and-ledger.md)). Use `--full` only for milestone or quarterly sweeps.
   - **Soak check:** If `<last_audited_sha>..HEAD` is under 24 hours old with minimal non-doc diff, advise skipping or running a focused pass (`deep security` or `deep tests`).
2. **Run deterministic probes first.** Store raw hits and clean passes in `~/.local/state/agent-packets/<date>-<slug>/`:
   - Repository CI gates (build, lint, type-check, tests, `fallow` dead-code and architecture boundaries where configured).
   - **Prod-vs-test LOC split:** Separate production lines from inline test blocks before flagging any file as a monolith.
   - Canon-derived probes: unused exports, duplicate authority or permission predicates, silent error catches (`catch {}`, swallowed errors), hardcoded limits contradicting config or docs, and doc-vs-code drift.
3. **Build a shared read-only context packet (`context.md`).** Include:
   - Commit list and diffstat for the audited range.
   - Open PRs (`gh pr list`), active freezes, and recorded decisions (`docs/adr/`, `docs/decisions/`).
   - **Live production context and recent incidents** (non-secret env knob names, deploy scripts vs live topology, and any live failure or eval drift since `<last_audited_sha>`). Never copy secret values.
   - The current audit ledger (tracked/deferred issues and settled/rejected tradeoffs).

## 2. Four Blind Independent Lenses

Run blind independent passes over the frozen SHA and context packet (via `mk-council`, `/swarm`, subagents, or sequential fresh passes). Pass Hard Rules 1-4 from `SKILL.md` verbatim plus the ledger rule: **do not re-flag any settled ledger entry unless a commit in `<base>..HEAD` touches that surface or satisfies its `revisit-when` condition.**

If a focus filter is given (`deep security`, `deep reliability`, `deep architecture`, `deep tests`, `deep frontend`), run only the matching lens(es).

### Lens 1: Security and Trust Boundaries
Trace exploit paths across touched high-risk surfaces: auth, authorization, OAuth scopes, untrusted inputs, SSRF/path traversal, pre-auth body/OOM limits, sandbox/network containment, and secret handling. Compose any repo-local security skill when present; reserve `security-audit` for external black-box engagements.

### Lens 2: Parity, Runtime, and Production Reliability
Check cross-surface parity (HTTP/CLI/MCP/UI), reboot/restart state replay, reconciler and concurrency races, drift between deploy scripts/config and live non-secret prod state, fail-open error paths, and root causes of recent live incidents.

### Lens 3: Alignment, Architecture, KISS, and Craft
Apply repository canon, `mk-taste`, and deep-module design heuristics:
- Deep vs shallow modules (thin pass-through wrappers, leaky seams, natural cycle breaks, true prod-LOC monoliths).
- Deletion test: what module, adapter, flag, compatibility shim, or dependency can be removed without loss? (1 adapter = hypothetical seam; 2 concrete implementations = real seam.)
- Say "boundary" only when naming `fallow` architecture boundary rules; use "seam" for module interfaces.
- Canonical doc freshness: present tense, no historical narration, no auto-discovered inventories or stale counts.

### Lens 4: Test Reality, Prune, and Evals
Read [test-quality.md](test-quality.md). Audit test changes and incident gaps for mock-vs-reality blind spots, false-confidence assertions, skipped CI suites, test-only prod seams, and slow/duplicate tests to prune. Explicitly ban coverage-expansion boilerplate.

## 3. Lead Verification and Report Format

Before reporting, open every cited `file:line` and relevant test at the frozen SHA. Drop unverified claims, duplicates, and by-design tradeoffs; record each rejection with a 1-line rationale.

Classify surviving findings into:
- **Wave A (execute now once approved):** Confirmed defects with clear fail-first tests, disjoint file ownership, and zero schema, live-data, or freeze collisions.
- **Wave B (defer and track):** Findings gated by an open PR, freeze, or live-state check.
- **Wave C (product / architectural bets):** Structural simplifications or principle tensions requiring Maurice's decision.
- **Direction (2-4 options max, separate from defects):** Concrete repo-evidenced opportunities, never generic idea lists.

Report sections:
1. **Header:** Frozen `HEAD` SHA, audited range, protected zones, and what was **not** audited.
2. **Wave A / Wave B / Wave C findings:** Ranked by severity x urgency x confidence, with exact `file:line`, lens violated, consequence, and fix (plus `introduced` / `pre-existing` in `branch` mode).
3. **Direction** (optional, 2-4 grounded bullets).
4. **Confirmed solid:** Craft, invariants, and areas verified clean.
5. **Rejected / verified-clean:** Dropped claims with 1-line rationale (candidates for the audit ledger), plus `mk-council` disagreement/seat evidence when `mk-council` was used.
