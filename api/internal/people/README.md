# api/internal/people/

Deduplicates speakers. The same person appears across multiple talks, often with the name
spelled differently.

```
naive pairwise = O(n²)
  BLOCKING:  double-metaphone(surname)  → compare only within blocks, O(n·b)
  WITHIN:    Jaro-Winkler on full name + company as tiebreak
```

## Files

| File | Purpose |
|---|---|
| [`people.go`](./people.go) | `Dedupe` — returns survivors plus an ID remap table. |

## Notes

This is classic **record linkage**. Blocking is what makes it tractable: comparing every
speaker to every other is 340² comparisons for one conference.

**Jaro-Winkler, not Levenshtein.** It weights matching prefixes, which suits short personal
names — `Jon`/`Jonathan` should score far closer than raw edit distance suggests.

Blocking on a **phonetic key** (`fuzzystrmatch`'s double-metaphone) catches `Smith`/`Smyth`,
which a literal blocking key would put in different buckets and never compare.

`Dedupe` returns a **remap table**, not just survivors. Callers must rewrite
`Talk.SpeakerIDs` through it or talks end up pointing at collapsed rows.
