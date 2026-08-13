# mobile/src/lib/query/

TanStack Query configuration.

## Files

| File | Purpose |
|---|---|
| [`client.ts`](./client.ts) | `createQueryClient` with cache defaults. |
| [`keys.ts`](./keys.ts) | Central query key factory. |

## Notes

**`staleTime` is deliberately long (1 hour).** Conference data is effectively static once
scraped. The venue case is "show me something instantly on bad wifi", not "be perfectly
fresh", so stale-while-revalidate is the right default rather than a compromise.

**All keys live in `keys.ts`.** Keys scattered across call sites mean an invalidation after a
mutation eventually misses a dependent query, and that bug is very hard to see. Keys are
hierarchical (`['conference', id, 'talks']`) so invalidating a conference invalidates
everything under it.

`gcTime` is 24 hours so backgrounding the app and returning does not force a refetch.
