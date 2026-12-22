#!/usr/bin/env python3
"""Build revora-complete.zip from the revora/ folder.

Leaves out dependencies, build output, local Vercel state and editor files.
Usage: python scripts/make-zip.py [output.zip]
"""
import os
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXCLUDE_DIRS = {".git", ".vercel", "node_modules", "dist", "build", "out", "app", "Web", "runtime", "Revora.xcodeproj", "__pycache__", "sync-data"}
EXCLUDE_FILES = {".DS_Store"}


def build(out_path):
    count = 0
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as z:
        for base, dirs, files in os.walk(ROOT):
            dirs[:] = sorted(d for d in dirs if d not in EXCLUDE_DIRS)
            for f in sorted(files):
                if f in EXCLUDE_FILES:
                    continue
                full = os.path.join(base, f)
                rel = os.path.relpath(full, ROOT).replace("\\", "/")
                z.write(full, "revora/" + rel)
                count += 1
    return count


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(ROOT), "revora-complete.zip")
    out = os.path.abspath(out)
    n = build(out)
    print(f"Wrote {out} with {n} files, {os.path.getsize(out)} bytes")
