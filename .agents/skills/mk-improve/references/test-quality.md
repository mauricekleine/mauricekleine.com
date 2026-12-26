# Test Quality, Reality, and Pruning

Keep test suites fast, honest, and coupled to real observable contracts. Reject both false-confidence tests and coverage-expansion boilerplate.

## Authoring Gate

Before adding or changing a test, confirm all four:

1. **Observable contract:** Protects real user-facing behavior, a security or storage invariant, or an independent API/protocol/config/architecture contract.
2. **Credible regression:** A realistic code or config bug would make this test fail.
3. **Real boundary:** If a helper test still passes with the production caller broken, move proof to the caller boundary and extend an existing test instead of duplicating.
4. **Zero test-only prod seams:** Never add production exports, flags, wrappers, or injection hooks solely to satisfy a unit test. Keep fakes and test harnesses strictly in test-only modules.

## Junk Patterns to Flag and Prune

- **Mock-vs-reality gaps:** Tests that pass because mocks fabricate the behavior under test (skipping real signature/auth verification, fabricating receipts, or ignoring persistence/replay paths).
- **Tautological or self-comparing assertions:** Comparing subject-generated values against themselves, duplicating static inventories, or grepping source code in ways that break on harmless identifier renames.
- **Implementation-coupled tests:** Asserting exact internal call order or private helper shapes instead of observable outputs and state transitions.
- **Unchecked negative controls:** Security tests whose negative case fails for the wrong reason instead of hitting the intended guard.
- **CI blind spots and leaks:** Suites present in the workspace that CI skips, slow duplicate integration tests inflating CI time, or leaked temp files outside managed tempdirs.

## Retention Bar (Do Not Prune)

- Keep executable security oracles (`proptest`, fuzz/property state machines), fail-first incident regressions, architecture/boundary invariants, and independent external-contract checks.
- Static or slower tests guarding an independent contract are not disposable.
- Baseline failures are defects to repair, not tests to delete.

## Audit Rules

- Never recommend adding boilerplate tests just to raise line coverage.
- Seed test audits with recent live incidents: ask why green tests missed each real failure.
- When deleting junk tests, remove any obsolete test-only production seam in the same PR and note what remaining proof still guards the contract.
