# mobile/src/theme/

Design tokens.

## Files

| File | Purpose |
|---|---|
| [`index.ts`](./index.ts) | `theme` — colors, spacing, radii. |

## Notes

**Deliberately minimal.** The visual language is not settled, and a premature token set is
harder to remove than to add to.

`color.xray` is its own accent so instrumented UI is unmistakably distinct from ordinary UI —
see [`features/xray`](../features/xray/README.md). Do not reuse it for anything else.

Exported `as const`, so token names are checked at compile time rather than being loose strings.
