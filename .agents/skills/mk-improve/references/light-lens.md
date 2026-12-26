# Light Mode: Pre-Execution Plan Stress-Test

Use `light` mode to pressure-test a proposed plan, roadmap, PR slice, or mid-grill option **before** writing code or filing issues.

## Rules

- Single read-only turn. Zero subagents, zero codebase grep sweeps, zero git-SHA freeze.
- Read only the repository's canon (`AGENTS.md`, `PRODUCT.md`, `PRINCIPLES.md`, `DESIGN.md`, `ARCHITECTURE.md` where present) and the plan or options already in context.
- Listen for ugliness first: "What a hack; there must be a better way."

## The 7 Lenses

Check the plan against every lens below; report only concrete flinches:

1. **Premature abstraction and ornament.** Flag buses, event envelopes, generic CRUD APIs, or feature flags built for 1-2 callers. Prefer plain helpers, existing primitives, or presence-based switches. One adapter is a hypothetical seam; two concrete implementations make a real seam.
2. **Enterprise theater vs. real stakes.** Cut IAM ceremony, multi-dashboard bloat, extra confirmation gates on clean paths, and defensive procedures that cost velocity without reducing credible risk.
3. **PR and work-graph bloat.** Collapse zero-caller foundation PRs, doc-only splits, and excessive wave fan-out into cohesive vertical slices shaped by real callers.
4. **Dependency and dual-implementation creep.** Reject heavy new dependencies or runtimes when ~100-200 LOC over existing libraries solves the job cleanly. Reject maintaining two servers, UIs, or filters for one concern.
5. **Premise and evidence check.** Ask whether the plan solves the real problem or obeys one user's literal phrasing. Reject complexity that lacks measured proof (latency numbers, live incident evidence, or real usage). Check whether an existing primitive already solves it.
6. **Design-level canon and boundary sanity.** Check alignment with the repository's stated pillars and deliberate non-goals. Verify auth, tenant isolation, and alert/recovery paths fail closed and stay outage-independent.
7. **Deletion and completeness bias.** Ask what can be deleted or merged before adding anything new. Prefer shipping the clean permanent solve over a layered workaround when the cost is small.

## Output Format

1. **What makes me flinch** (ranked highest leverage first). For each item:
   - Lens violated
   - Why it adds drag or risk
   - Leaner replacement
2. **Keep untouched** (1-3 bullets naming strong choices worth preserving).
3. **Tightened plan** (updated slice list or recommendation; ask 1 concise confirmation question only if a real tradeoff remains).

If nothing flinches, say `Plan Stress-Test: clean, no simplifications.` and stop.
