# mobile/app/(tabs)/

The main tab navigator. A route **group** — the parentheses keep it out of the URL.

## Files

| File | Route | Purpose |
|---|---|---|
| [`_layout.tsx`](./_layout.tsx) | — | Tab bar configuration. |
| [`index.tsx`](./index.tsx) | `/` | Conferences already ingested. |
| [`search.tsx`](./search.tsx) | `/search` | Find a conference by name. |

## Notes

**Name search is a primary entry point, not a convenience.** Typing a schedule URL on a phone
is miserable; URLs arrive via the share sheet instead. See
[ADR 0001](../../../docs/decisions/0001-expo-plus-go-split.md).

`index.tsx` should read the local [SQLite replica](../../src/lib/db/README.md) first so the
list renders instantly on bad wifi.
