package llm

import "context"

// Structured forces a tool call whose input matches out's schema, unmarshals into out,
// and on a schema violation retries once with the validation error appended.
//
// Callers should batch (~25 talks per call) and put the taxonomy and instructions in the
// cached prompt prefix so repeated batches amortise it.
func Structured(ctx context.Context, c *Client, prompt string, out any) error { panic("TODO") }
