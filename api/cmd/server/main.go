// Command server runs the conf-prep HTTP API.
//
// Deployed separately from the worker: the API scales on request rate, workers on queue
// depth, and they must not share a memory budget.
package main

func main() {}
