# mobile/src/features/selection/

Gate 2: choosing which technologies to prepare for. This is the screen the whole pipeline
exists to serve.

## Files

| File | Purpose |
|---|---|
| [`facets.ts`](./facets.ts) | Facet order, labels, and grouping by `EntityKind`. |
| [`useSelection.ts`](./useSelection.ts) | Selection state, held as a `Set`. |
| [`FacetedSelector.tsx`](./FacetedSelector.tsx) | The selector UI. |

## Notes

**Faceting is not decoration.** Talks mention languages, frameworks, products, specs, concepts
and vendors — flattening ~200 of those into one alphabetical list makes the screen unusable.
Groups are ordered by `FACET_ORDER` and items within a group by **centrality**, so what matters
at *this* conference surfaces first.

Selection is a `Set`, so membership checks while rendering a few hundred chips are O(1) and
intersecting the selection with the talk list stays cheap.

Filtering uses `useDeferredValue`: the text input updates immediately while the long chip list
re-renders at lower priority, so typing never feels blocked.

Saving a selection is what moves the server off `AWAITING_SELECTION`. It should be an
**optimistic** mutation — the user should not wait on a round trip to see their own tap.
