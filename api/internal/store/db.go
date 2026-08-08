// Package store owns Postgres access. Queries are written as SQL in queries/ and
// compiled to typed Go by sqlc into gen/. Nothing outside this package imports gen.
package store

import "context"

// DB wraps a pgx pool.
type DB struct{}

// InTx runs fn inside a transaction, rolling back on error. Pipeline state changes and
// their River enqueues both go through here so they commit atomically.
func (d *DB) InTx(ctx context.Context, fn func(ctx context.Context) error) error { panic("TODO") }
