# mobile/src/features/xray/

The concept toggle: reveals which CS concepts and algorithms are running behind each screen.

**A product feature, not a debug panel.** The audience is engineers at a developer conference,
so the machinery being legible is part of the value. All copy here is user-facing.

## Files

| File | Purpose |
|---|---|
| [`XrayProvider.tsx`](./XrayProvider.tsx) | Global on/off context. |
| [`ConceptBadge.tsx`](./ConceptBadge.tsx) | Inline marker beside the UI a technique drives. |
| [`ConceptPanel.tsx`](./ConceptPanel.tsx) | Per-screen panel: server traces + client techniques. |
| [`clientConcepts.ts`](./clientConcepts.ts) | Statically declared client-side algorithms, per route. |

## Notes

**Two sources, one surface.** Server-side concepts arrive as measured
[`ConceptTrace`](../../../../api/internal/trace/README.md) rows with real durations and
counters. Client-side techniques cannot be measured the same way, so they are declared in
`clientConcepts.ts` and rendered through the same panel.

**Keep `clientConcepts.ts` honest.** If a screen stops using windowing, remove the entry. A
panel that claims techniques the code no longer uses is worse than no panel.

`ConceptBadge` and `ConceptPanel` **render `null` when the toggle is off**, so they are safe to
leave anywhere in the tree — no conditional wrapping needed at call sites.

`ConceptPanel` takes the **route path** (`/conference/[id]/select`) to look up client concepts.
Pass it, or the panel silently shows only server traces.

This is the client half of [ADR 0004](../../../../docs/decisions/0004-concept-traces.md); the
backend half is [`api/internal/trace`](../../../../api/internal/trace/README.md).
