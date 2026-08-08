// Package render is the tier-3 fallback for JS-only sites. It delegates to a hosted
// browser (Firecrawl/Browserbase) rather than running Chrome in-process: Chrome's
// memory profile must not share a process with the API.
package render
