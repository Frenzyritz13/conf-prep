# api/internal/trace/

Records which algorithms actually ran, with measurements. This powers the in-app x-ray
toggle.

**This is a product feature, not debug logging.** The audience is engineers attending a
developer conference, so the machinery being legible is part of the value. Copy here is
user-facing.

## Files

| File | Purpose |
|---|---|
| [`trace.go`](./trace.go) | `Emitter` interface, and `Timer` for measuring one execution. |
| [`catalog.go`](./catalog.go) | User-facing display name and explanation per concept. |

## Notes

**Why this is its own package.** Traces are cross-cutting — `ingest`, `extract`, `normalize`
and `schedule` all emit them. Putting emission inside any one of those would make it an
accidental dependency of the others. It imports only [`core`](../core/README.md), so anything
may import it without creating a cycle.

**Emit from inside the algorithm, never from the call site.** If the union-find
implementation reports its own merge count, a trace cannot claim something the code did not
do. Traces that lie are worse than no traces.

**Writes join the caller's transaction.** River delivers at-least-once, and a redelivered job
must not double-count.

**`Outcome` is untyped on purpose.** Aho-Corasick reports `llm_calls_avoided`, union-find
reports `merges` and `tree_depth`, the sweep line reports `overlaps_found`. Typed columns
would mean a migration per algorithm.

Adding a concept means adding its `catalog.go` entry in the same change — a trace with no
explanation renders as a bare slug in the UI. Full rationale in
[ADR 0004](../../../docs/decisions/0004-concept-traces.md).

The client half lives in
[`mobile/src/features/xray/`](../../../mobile/src/features/xray/README.md).
