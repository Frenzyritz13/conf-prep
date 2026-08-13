# api/internal/schedule/

Answers "do my picks clash?" and "what is the best set I can actually attend?".

```
   09:00      10:00      11:00
     ├───A────┤
          ├─────B─────┤
                 ├──C──┤

  overlaps: sort by start + min-heap on end        → SWEEP LINE, O(n log n)
  best set: sort by end, p(i) = last compatible i
            opt(i) = max( wᵢ + opt(p(i)), opt(i−1) ) → weighted interval scheduling
```

## Files

| File | Purpose |
|---|---|
| [`schedule.go`](./schedule.go) | `FindConflicts` (sweep line) and `BestSubset` (DP). |

## Notes

These fall out of already having `starts_at`/`ends_at` — the feature costs almost nothing
beyond the data model and is highly visible at the venue.

**Ship greedy first.** Earliest-finish-first is *provably optimal* for maximising the
**count** of talks. The DP is only needed once talks carry different interest weights.

The client mirrors the sweep line in
[`mobile/src/features/schedule/overlaps.ts`](../../../mobile/src/features/schedule/README.md)
so conflicts recompute instantly offline. **If you change the semantics here, change them
there too.**

Talks with no published time slot are dropped, not treated as all-day: a talk with no time
cannot clash with anything.
