# conf-prep

Point it at a conference — by URL or by name — and it extracts the talks, speakers and
technologies, lets you pick what you care about, then generates project ideas and verified
prep resources so the talks actually land.

Built for **attendees preparing to learn**, not speakers preparing material.

> **Status: scaffold.** The structure, contracts and decisions are in place. Nothing is
> implemented yet — Go functions are `panic("TODO")` and client screens render empty state.

## Why an app and not a website

Three things the phone does better, and they shaped the design rather than being bolted on:

- **Share-sheet ingestion.** Typing a schedule URL on a phone is miserable; browsing the
  conference site and hitting Share → conf-prep is natural.
- **Push on completion.** Scrapes take 30s–3min. Backgrounding the app becomes fine instead
  of a failure mode.
- **Offline at the venue.** Conference wifi is famously terrible, and a hallway is exactly
  where you want your prep plan.

## How it works

A checkpointed pipeline with two gates that wait on you:

```
resolve(url | name) → candidates → [YOU CONFIRM WHICH EVENT]
  → fetch → talks + speakers → extract technologies → normalize
  → [YOU PICK WHAT TO PREP FOR]
  → project ideas + validated resources
```

Everything before the second gate is cached and shared across users; everything after is
yours. Full detail, with diagrams, in [docs/architecture.md](docs/architecture.md).

## The x-ray toggle

There is a switch that reveals which algorithms are running behind each screen — the
Aho-Corasick pass that matches technology names in one scan, the union-find that collapses
`React`/`ReactJS`/`react.js` into one entry, the sweep line that finds your schedule
clashes. The audience is engineers at a developer conference, so the machinery is part of
the product. See [ADR 0004](docs/decisions/0004-concept-traces.md).

## Layout

| Path | What's there |
|---|---|
| [api/](api/README.md) | Go backend — HTTP API and River workers |
| [mobile/](mobile/README.md) | Expo app (iOS/Android, web export as a bonus) |
| [contracts/](contracts/README.md) | `openapi.yaml` — source of truth for the HTTP boundary |
| [docs/](docs/README.md) | Architecture and decision records |
| [deploy/](deploy/README.md) | Dockerfiles and Fly configs |
| [.github/workflows/](.github/workflows/README.md) | CI |
| [scripts/](scripts/README.md) | Repo maintenance (markdown link checker) |

## Getting started

Requires Go 1.26+, Node 24+, and Postgres 16+ with `pg_trgm` and `fuzzystrmatch`.

```bash
cd mobile && npm install && cd ..
make migrate        # apply database migrations
make api            # terminal 1 — HTTP API
make worker         # terminal 2 — River workers
make mobile         # terminal 3 — Expo dev server
```

Run `make help` for everything else. `make gen` regenerates all generated code; CI fails if
it is stale.

## Conventions

Read [CLAUDE.md](CLAUDE.md) before changing anything. The two that bite hardest:

- **Every folder has a README, and it is updated in the same commit as the files it
  describes.** The folder boundaries here carry real design intent, and this is where that
  intent is written down at the point of use.
- **Go import rules.** `internal/core` depends on nothing; domain packages do not import
  each other; composition happens only in `pipeline` and `httpapi`. Breaking these produces
  import cycles that are painful to unwind.

## Stack

Expo SDK 57 · React 19.2 · React Native 0.86 · TanStack Query · expo-sqlite
Go 1.26 · chi · pgx + sqlc · River · Postgres (pg_trgm, fuzzystrmatch, later pgvector)
Anthropic API for extraction and generation
