# api/internal/llm/

Anthropic client and the structured-output machinery.

## Files

| File | Purpose |
|---|---|
| [`client.go`](./client.go) | Client construction and plain completions. |
| [`schema.go`](./schema.go) | Reflects a Go struct into a JSON Schema for a tool definition. |
| [`toolloop.go`](./toolloop.go) | Forces a tool call, unmarshals, retries once on schema violation. |

## Notes

**This package exists because Go has no `generateObject`.** In TypeScript the AI SDK gives
schema-validated structured output for free; here it is reflect → force tool call →
unmarshal → validate → retry. Roughly 100 lines, written once, and the compile-time types
you get back are arguably better than Zod's. This is the acknowledged cost of the Go choice —
[ADR 0001](../../../docs/decisions/0001-expo-plus-go-split.md).

**Always force the tool call.** Asking for JSON in prose and parsing it is how you get
occasional markdown fences and broken pipelines.

**Batch, and cache the prefix.** Callers should send ~25 talks per call with the taxonomy and
instructions in the prompt-cache prefix. Extraction is not the cost driver in this system,
and batching is why.

Retry **once** with the validation error appended, then fail. An unbounded repair loop on a
malformed response burns tokens without converging.
