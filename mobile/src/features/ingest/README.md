# mobile/src/features/ingest/

Getting a conference into the app.

## Files

| File | Purpose |
|---|---|
| [`useShareIntent.ts`](./useShareIntent.ts) | Receives URLs shared in from a browser. **Primary** ingestion path. |
| [`SearchForm.tsx`](./SearchForm.tsx) | Name search, debounced 350ms. |
| [`CandidateList.tsx`](./CandidateList.tsx) | Gate 1 — pick which event was meant. |

## Notes

**The share sheet is the main way conferences get in.** Typing a schedule URL on a phone is
miserable; browsing the conference site and hitting Share → conf-prep is natural. Name search
is the other primary path. Manual URL entry is the fallback. See
[ADR 0001](../../../../docs/decisions/0001-expo-plus-go-split.md).

`useShareIntent` is a stub: it needs the `expo-share-intent` config plugin, which adds the iOS
share extension target and the Android intent filter. **Not yet installed.**

Debouncing search is not cosmetic — each keystroke would otherwise cost a search-provider call
that we pay for.
