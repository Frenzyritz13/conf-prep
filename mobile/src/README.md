# mobile/src/

Everything that is not a route. Organised **by feature, mirroring the Go packages** — not by
layer.

## Subfolders

| Folder | Purpose |
|---|---|
| [`features/`](./features/README.md) | Domain features: ingest, selection, schedule, prep, x-ray. |
| [`components/`](./components/README.md) | Shared presentational primitives. |
| [`lib/`](./lib/README.md) | API client, local database, query configuration. |
| [`hooks/`](./hooks/README.md) | Generic reusable hooks. |
| [`theme/`](./theme/README.md) | Design tokens. |

## Notes

**Feature-first, not layer-first.** There is no `screens/`, `services/` or `utils/`. A change
to the selection UX touches `features/selection/` and nothing else; layer-first packaging
would spread the same change across three directories.

Feature folders **do not import each other**. The exception is
[`features/xray/`](./features/xray/README.md), which is cross-cutting by design — every
feature may render a `ConceptBadge`.

Anything genuinely shared moves to `components/ui/` or `lib/`, not into a sibling feature.
