# mobile/src/hooks/

Generic reusable hooks. Anything domain-specific belongs in its
[feature](../features/README.md) folder.

## Files

| File | Purpose |
|---|---|
| [`useDebounce.ts`](./useDebounce.ts) | Debounces a rapidly-changing value. |

## Notes

`useDebounce` backs the conference name search, turning one request per keystroke into one per
pause in typing. That matters because each search costs a paid provider call.

Keep this folder small. A hook that references a domain type is a feature hook.
