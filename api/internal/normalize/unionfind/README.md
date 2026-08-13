# api/internal/normalize/unionfind/

Disjoint-set forest with path compression and union by rank. No external dependencies.

## Files

| File | Purpose |
|---|---|
| [`unionfind.go`](./unionfind.go) | `Set`, `Find`, `Union`, `Groups`. |

## Notes

**Why this and not repeated SQL updates.** Alias equivalence is transitive and pairs arrive
in arbitrary order: discovering `React ~ ReactJS` and later `ReactJS ~ react.js` must put all
three in one group. Repeated `UPDATE … SET canonical_id` is slower and subtly wrong depending
on merge order. Union-find gets the transitive closure in one pass at near-constant amortised
cost.

This package emits a [`trace`](../../trace/README.md) reporting merge count and tree depth —
that surfaces in the app's x-ray panel, so keep the counters accurate.
