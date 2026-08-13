# mobile/src/features/schedule/

Selected talks on a time axis, with clashes flagged.

## Files

| File | Purpose |
|---|---|
| [`overlaps.ts`](./overlaps.ts) | Sweep-line conflict detection. |
| [`ConflictGrid.tsx`](./ConflictGrid.tsx) | Renders the clashes. |

## Notes

**This mirrors [`api/internal/schedule`](../../../../api/internal/schedule/README.md) on
purpose.** Recomputing on device means conflicts are instant and work with no signal — which is
the situation at an actual conference. **If you change the semantics on either side, change
both.**

Sweep line, not pairwise comparison: sort by start, walk once holding only the talks still
running. O(n log n) instead of O(n²).

Talks with **no published time slot are dropped**, not treated as all-day. Some conferences
announce the lineup before the timetable, and a talk with no time cannot clash with anything.
The `isScheduled` type guard in [`lib/api/types.ts`](../../lib/api/README.md) does the
narrowing.
