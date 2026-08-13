# mobile/app/

expo-router routes. File-based: the path here *is* the URL.

```
_layout.tsx                    providers (Query, x-ray, status bar)
(tabs)/                        main tab navigator
resolve/[jobId].tsx            GATE 1 — confirm which event
conference/[id]/               a single conference
```

## Files

| File | Route | Purpose |
|---|---|---|
| [`_layout.tsx`](./_layout.tsx) | — | Root layout. Providers only. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`(tabs)/`](./%28tabs%29/README.md) | Tab navigator — my conferences, find. |
| [`resolve/`](./resolve/README.md) | Gate 1 — candidate confirmation. |
| [`conference/`](./conference/README.md) | Everything scoped to one conference. |

## Notes

**Route files contain no business logic.** Read params, render a feature component from
[`src/features/`](../src/features/README.md). Nothing else.

`(tabs)` is a **route group**: the parentheses mean it organises files without adding a URL
segment.

`typedRoutes` is enabled in [`app.json`](../app.json), so route types are generated on
`expo start`. A `href` that does not resolve is a typecheck error.

This README is safe here: expo-router only treats `.js/.jsx/.ts/.tsx` files as routes, so
Markdown is ignored.
