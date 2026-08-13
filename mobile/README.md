# mobile/

The Expo app. Native-first (iOS/Android); web export exists but is not the design target.

```
app/     routes only — expo-router file-based routing
src/     everything else, organised by feature
```

## Files

| File | Purpose |
|---|---|
| [`package.json`](./package.json) | Deps and scripts. |
| [`app.json`](./app.json) | Expo config — scheme, plugins, typed routes, universal links. |
| [`tsconfig.json`](./tsconfig.json) | Extends `expo/tsconfig.base` with `strict: true`. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`app/`](./app/README.md) | Routes. No business logic. |
| [`src/`](./src/README.md) | Features, components, lib, theme. |
| [`assets/`](./assets/README.md) | Icons and splash images. |

## Stack

Expo SDK 57 · React 19.2 · React Native 0.86 · expo-router (typed routes) ·
TanStack Query · expo-sqlite · FlashList

## Notes

**Routes hold no logic.** A file in `app/` wires params to a feature component and stops.
expo-router makes it very easy to accrete business logic into route files, and once that
happens it is neither testable nor reusable across the web export.

**Two dependency workarounds, both deliberate:**

- `overrides.react-dom` pins 19.2.3. SDK 57 pins `react@19.2.3`, but `expo-router` pulls
  `react-dom@19.2.8`, which peer-requires `react@^19.2.8` — an unsatisfiable tree. Overriding
  `react-dom` is safer than moving `react` off the version the SDK expects.
- `openapi-typescript` is invoked via `npx`, not installed. It peer-requires TypeScript
  `^5.x` and SDK 57 ships TypeScript 6. It is a codegen CLI, so isolating it costs nothing.

Add Expo packages with `npx expo install`, never plain `npm install` — that is what resolves
SDK-correct versions.

`npm run gen:api` regenerates API types from
[`contracts/openapi.yaml`](../contracts/README.md). CI fails if they are stale.
