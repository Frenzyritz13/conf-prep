# scripts/

Repository maintenance scripts. Python 3 with no third-party dependencies, so they run
anywhere without a virtualenv.

## Files

| File | Purpose |
|---|---|
| [`check_links.py`](./check_links.py) | Verifies every relative markdown link resolves. |

## Notes

`check_links.py` exists because of the per-folder README convention in
[CLAUDE.md](../CLAUDE.md): the repo carries a few hundred relative links, and without a check
a single rename silently rots dozens of them. A convention that is not enforced decays.

It skips fenced code blocks and inline code, since those contain illustrative link syntax
rather than real links.

Run via `make check-links`. Wired into both CI workflows.
