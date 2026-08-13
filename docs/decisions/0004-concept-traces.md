# 0004 — Concept traces are persisted data, not logs

- **Status:** accepted
- **Date:** 2026-08-07

## Context

The app will ship a toggle that reveals which CS concepts and algorithms are running behind
each screen: Aho-Corasick during extraction, bounded fan-out during scraping, union-find
during normalization, sweep line on the conflict grid. The audience is engineers attending
a developer conference, so making the machinery legible is a product feature.

The toggle itself is trivial UI. The question is where its data comes from.

## Decision

Every pipeline stage emits a `ConceptTrace` row — concept, stage, input size, duration,
outcome counters — persisted alongside the conference and served to the client. Emission
happens **inside the algorithm**, not at the call site.

## Consequences

This is designed in from the start specifically because retrofitting it is expensive:
provenance means touching every River worker and every ingestion adapter. Designed in, the
toggle is a client-side reveal over data already on the device — so it works offline at the
venue, which is exactly where someone would poke at it.

**`outcome` is `jsonb`, not typed columns.** Each concept reports something different:
`llm_calls_avoided` for Aho-Corasick, `merges` and `tree_depth` for union-find,
`overlaps_found` for the sweep line. Typed columns would mean a migration per algorithm.

**Emit from the concept, not the caller.** If the union-find implementation reports its own
statistics, a trace cannot drift from what actually ran. Traces that lie are worse than no
traces.

**Writes join the caller's transaction**, so an at-least-once redelivery does not
double-count.

Client-side techniques (windowing, deferred filtering, set intersection) have no server
trace to measure. They are declared statically in
[clientConcepts.ts](../../mobile/src/features/xray/clientConcepts.ts) and render through the
same panel — different mechanism, same toggle. Keep that list honest: if a screen stops
using a technique, remove it.

User-facing copy for each concept lives in
[trace/catalog.go](../../api/internal/trace/catalog.go), beside the emitter, so adding a
concept means adding its explanation.
