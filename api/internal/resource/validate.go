package resource

import "context"

// validate issues bounded-concurrency HEAD requests and keeps only 2xx responses.
// Results are memoized by URL with a TTL, since entities share canonical links.
func validate(ctx context.Context, urls []string) (map[string]bool, error) { panic("TODO") }
