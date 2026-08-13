# mobile/src/features/

Domain features. Each folder owns its UI, state and local logic, and maps onto a Go package
of the same name.

## Subfolders

| Folder | Mirrors | Purpose |
|---|---|---|
| [`ingest/`](./ingest/README.md) | `internal/resolve`, `internal/ingest` | Getting a conference in: share sheet, name search, gate 1. |
| [`selection/`](./selection/README.md) | `internal/normalize` | Gate 2 — the faceted technology selector. |
| [`schedule/`](./schedule/README.md) | `internal/schedule` | Conflict detection and display. |
| [`prep/`](./prep/README.md) | `internal/generate`, `internal/resource` | Ideas and resources. |
| [`xray/`](./xray/README.md) | `internal/trace` | The concept toggle. Cross-cutting. |

## Notes

**Features do not import each other**, except `xray` — that one is deliberately global, since
any feature may want to reveal what it is doing.

The mirroring is intentional: when a Go package changes shape, its client counterpart is
obvious.
