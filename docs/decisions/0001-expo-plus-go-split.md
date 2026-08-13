# 0001 — Expo client, Go backend

- **Status:** accepted
- **Date:** 2026-08-07

## Context

The app needs: heterogeneous web scraping, LLM extraction, durable multi-step
orchestration, and a mobile client. An all-TypeScript stack (Next.js + Vercel AI SDK +
Inngest) was the initial recommendation because the AI SDK gives `generateObject` with Zod
schemas essentially for free.

## Decision

Expo (React Native, native-first, web export as a bonus) with a Go backend.

## Consequences

**Better with Go.** Concurrent fan-out over ~340 talk detail pages is a dozen lines with
`errgroup` plus a semaphore, and genuinely outperforms the Node equivalent. Single static
binary, low memory, cheap on Fly or Cloud Run. This is the majority of the backend by
volume.

**Worse with Go.** No `generateObject`/Zod equivalent, so structured output is hand-rolled:
reflect a Go struct into JSON Schema, force a tool call, unmarshal, retry once on schema
violation. Roughly 100 lines in [internal/llm](../../api/internal/llm/), after which it is
fine — and the compile-time types are arguably better than Zod's. `anthropic-sdk-go` is
younger than the TS and Python SDKs. `go-readability` is weaker than Python's trafilatura,
though Tier 1 adapters mean most ingestion parses JSON anyway.

**Mobile earns its keep**, which is why the form factor is not just a skin:
- Share-sheet ingestion — typing a schedule URL on a phone is miserable; Share → conf-prep
  is natural. This makes search-by-name the *primary* input, not a nice-to-have.
- Push on completion — scrapes take 30s–3min; backgrounding the app becomes fine rather
  than a failure mode.
- Offline at the venue — conference wifi is famously bad, and the whole point is using this
  while standing in a hallway.

A consequence worth recording: "paste the schedule text" was going to be the Tier 4 escape
hatch for the long tail. It does not survive the phone. Search-by-name therefore had to
move into v1 rather than being deferred.

The LLM layer is cleanly separable. If it ever genuinely hurts, extraction can move to a
small Python or TS sidecar. Do not pre-build that.
