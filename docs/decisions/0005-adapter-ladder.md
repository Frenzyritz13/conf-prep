# 0005 — Ingestion is an adapter ladder, not a scraper

- **Status:** accepted
- **Date:** 2026-08-07

## Context

Conference websites are wildly heterogeneous: static HTML schedules, JS-only SPAs, PDF
agendas, one-page-per-talk sites, Notion pages. Writing "a scraper" means writing one that
is bad at all of them.

A large share of developer conferences, however, run on a handful of platforms that expose
public structured data — Sessionize, pretalx, frab/pentabarf, Sched.

## Decision

A chain of responsibility over an `Adapter` interface, dispatching to the cheapest rung
that claims the URL.

| Tier | Method | Cost | Reliability |
|---|---|---|---|
| 1 | Platform API | ~free | Very high, structured |
| 2 | fetch + goquery/readability → LLM | cheap | Good on static HTML |
| 3 | Headless render (hosted) → LLM | expensive | Handles SPAs |

## Consequences

Tier 1 hits skip both cost drivers — browser minutes and LLM tokens — so the ladder is a
cost decision as much as a reliability one.

Exact endpoint shapes for Sessionize and pretalx **must be verified** before implementing;
the APIs are public but the response schemas were not confirmed during design.

Tier 3 is **outsourced to a hosted browser** (Firecrawl/Browserbase) rather than running
`chromedp` in-process. Chrome eats memory and dies, and it must not share a process with
the API. Self-hosting in a separate worker deployment is the later optimisation if cost
turns.

A "user pastes the schedule text" Tier 4 was designed and then dropped: it is a poor
experience on a phone. See [0001](0001-expo-plus-go-split.md) — that removal is what forced
search-by-name into v1.
