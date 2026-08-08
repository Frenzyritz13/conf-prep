// Package httpapi is the HTTP boundary. Handler signatures are generated from
// contracts/openapi.yaml into gen/; this package implements them.
//
// Read and write paths are deliberately different shapes: reads use keyset pagination
// and the entity->talks inverted index, writes open a transaction and enqueue a job.
package httpapi

import "net/http"

// NewRouter builds the chi router with middleware applied.
func NewRouter() http.Handler { panic("TODO") }
