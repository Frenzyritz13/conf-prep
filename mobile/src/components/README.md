# mobile/src/components/

Shared presentational components. Nothing here knows about conferences, talks or the pipeline —
domain-aware UI belongs in [`features/`](../features/README.md).

## Subfolders

| Folder | Purpose |
|---|---|
| [`ui/`](./ui/README.md) | Primitives. |

## Notes

If a component needs a domain type from [`lib/api/types`](../lib/api/README.md), it is a feature
component, not a primitive. Move it.
