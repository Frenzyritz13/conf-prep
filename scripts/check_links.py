#!/usr/bin/env python3
"""Verify every relative markdown link in the repo resolves to a real path.

The per-folder README convention (see CLAUDE.md) means this repo carries a few hundred
relative links. Without a check, a rename silently rots dozens of them.

Skips fenced code blocks and inline code, since those contain illustrative link syntax
rather than real links.
"""
from __future__ import annotations

import os
import re
import sys
from urllib.parse import unquote

LINK = re.compile(r"\[([^\]]*)\]\(([^)\s]+(?:\([^)]*\)[^)\s]*)*)\)")
FENCE = re.compile(r"^\s*(```|~~~)")
INLINE_CODE = re.compile(r"`[^`]*`")
SKIP_DIRS = {".git", "node_modules", ".expo", "dist", "web-build"}
EXTERNAL = ("http://", "https://", "mailto:", "#", "tel:")


def strip_uncheckable(text: str) -> str:
    """Blank out fenced blocks and inline code so their examples aren't treated as links."""
    out, in_fence = [], False
    for line in text.splitlines():
        if FENCE.match(line):
            in_fence = not in_fence
            out.append("")
            continue
        out.append("" if in_fence else INLINE_CODE.sub("``", line))
    return "\n".join(out)


def main() -> int:
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    broken: list[tuple[str, str]] = []
    checked = 0

    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            if not name.endswith(".md"):
                continue
            path = os.path.join(dirpath, name)
            with open(path, encoding="utf-8") as fh:
                text = strip_uncheckable(fh.read())

            for _, target in LINK.findall(text):
                if target.startswith(EXTERNAL):
                    continue
                bare = unquote(target.split("#")[0])
                if not bare:
                    continue
                checked += 1
                if not os.path.exists(os.path.normpath(os.path.join(dirpath, bare))):
                    broken.append((os.path.relpath(path, root), target))

    print(f"checked {checked} relative markdown links")
    if broken:
        print(f"\n{len(broken)} broken:", file=sys.stderr)
        for src, target in broken:
            print(f"  {src} -> {target}", file=sys.stderr)
        return 1
    print("all resolve")
    return 0


if __name__ == "__main__":
    sys.exit(main())
