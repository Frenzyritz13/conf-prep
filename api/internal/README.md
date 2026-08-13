# api/internal/

All backend implementation. `internal/` is compiler-enforced: nothing outside this module
can import any of it, which is why there is no `pkg/`.

Packages are organised **by domain, not by layer**. There is no `models/`, `services/` or
`handlers/`. A change to entity normalization touches `normalize/` and nothing else;
layer-first packaging would fan the same change across three directories.

## Subfolders

**Domain types**

| Folder | Purpose |
|---|---|
| [`core/`](./core/README.md) | Every domain type. Depends on nothing. |

**Pipeline stages** — each owns one algorithmic step

| Folder | Purpose |
|---|---|
| [`resolve/`](./resolve/README.md) | Conference name → candidate events (gate 1 input). |
| [`ingest/`](./ingest/README.md) | The adapter ladder: platform APIs → HTML → headless render. |
| [`extract/`](./extract/README.md) | Aho-Corasick pass, then LLM on the residue. |
| [`normalize/`](./normalize/README.md) | Collapse aliases onto canonical entities. |
| [`people/`](./people/README.md) | Speaker deduplication by record linkage. |
| [`schedule/`](./schedule/README.md) | Conflict detection and best-attendable-subset. |
| [`generate/`](./generate/README.md) | Project idea generation. |
| [`resource/`](./resource/README.md) | Prep links, gathered and liveness-checked. |

**Infrastructure**

| Folder | Purpose |
|---|---|
| [`pipeline/`](./pipeline/README.md) | The FSM and River job definitions. Composes the domains. |
| [`store/`](./store/README.md) | Postgres access, migrations, sqlc queries. |
| [`httpapi/`](./httpapi/README.md) | chi router, handlers, middleware. |
| [`llm/`](./llm/README.md) | Anthropic client, schema reflection, tool-use loop. |
| [`trace/`](./trace/README.md) | Concept trace emission. Cross-cutting. |
| [`auth/`](./auth/README.md) | JWT verification against the provider's JWKS. |
| [`config/`](./config/README.md) | Environment → typed config, fail fast at boot. |

## Notes

Only `pipeline` and `httpapi` may import several domain packages at once. If another package
needs two domains, the composition probably belongs in one of those two. See
[ADR 0003](../../docs/decisions/0003-core-types-package.md).
