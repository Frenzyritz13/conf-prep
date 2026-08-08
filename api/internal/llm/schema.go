package llm

// SchemaFor reflects a Go struct into a JSON Schema suitable for a tool definition.
// This is the same machinery the HTTP contract uses, kept separate because tool schemas
// need Anthropic-specific shaping.
func SchemaFor(v any) (map[string]any, error) { panic("TODO") }
