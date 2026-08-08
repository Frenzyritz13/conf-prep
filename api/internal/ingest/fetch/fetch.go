// Package fetch is the polite, resilient HTTP client shared by every adapter.
//
// Layers, outermost first: per-host token bucket (x/time/rate), robots.txt crawl-delay,
// circuit breaker per host, exponential backoff with full jitter.
package fetch
