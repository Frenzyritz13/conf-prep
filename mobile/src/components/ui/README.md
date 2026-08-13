# mobile/src/components/ui/

Presentational primitives. Styled from [`theme`](../../theme/README.md), no domain knowledge.

## Files

| File | Purpose |
|---|---|
| [`Screen.tsx`](./Screen.tsx) | Standard screen container — background and base padding. |
| [`Chip.tsx`](./Chip.tsx) | Selectable pill. The core interaction of the entity selector. |

## Notes

Deliberately sparse. The visual language is not settled, and a speculative component library is
harder to remove than to add to.

`Chip` is used a few hundred times on one screen, so keep its render path cheap — no per-item
allocation of styles or handlers where it can be avoided.
