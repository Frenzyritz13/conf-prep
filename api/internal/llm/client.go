// Package llm wraps anthropic-sdk-go. Go has no generateObject/Zod equivalent, so
// structured output is assembled here: reflect a Go struct into JSON Schema, force a
// tool call against it, unmarshal, and retry once with the validation error on mismatch.
package llm

import "context"

// Client is the shared Anthropic client.
type Client struct{}

// Complete sends a plain text completion.
func (c *Client) Complete(ctx context.Context, prompt string) (string, error) { panic("TODO") }
