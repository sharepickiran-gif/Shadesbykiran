#!/usr/bin/env python3
"""Hide/show/list gallery works in assets/gallery-data.js.

Usage (from the site folder):
    python3 assets/tools/gallery.py list [Medium]
    python3 assets/tools/gallery.py hide "Exact Title"
    python3 assets/tools/gallery.py show "Exact Title"

Options for hide/show:
    --image TEXT   only the entry whose image path contains TEXT
    --all          change every entry with that title
    --file PATH    use a different gallery-data.js (mainly for testing)

Only the `show: true/false` flag on the matching line is changed;
the rest of the file is left byte-for-byte identical.
Standard library only.
"""
import argparse
import difflib
import json
import os
import re
import sys
import tempfile

ENTRY_RE = re.compile(
    r'title:\s*("(?:[^"\\]|\\.)*")'
    r'.*?medium:\s*("(?:[^"\\]|\\.)*")'
    r'(?:.*?image:\s*("(?:[^"\\]|\\.)*"))?'
    r'.*?show:\s*(true|false)'
)


def find_data_file(explicit):
    if explicit:
        return explicit
    here = os.path.dirname(os.path.abspath(__file__))
    candidates = [
        os.path.join(here, "..", "gallery-data.js"),          # assets/tools/ -> assets/
        os.path.join(os.getcwd(), "assets", "gallery-data.js"),
        os.path.join(os.getcwd(), "gallery-data.js"),
    ]
    for path in candidates:
        if os.path.isfile(path):
            return os.path.normpath(path)
    sys.exit("Could not find gallery-data.js. Run from the site folder, "
             "or pass --file PATH.")


def parse_entries(lines):
    entries = []
    for i, line in enumerate(lines):
        m = ENTRY_RE.search(line)
        if not m:
            continue
        try:
            title = json.loads(m.group(1))
            medium = json.loads(m.group(2))
            image = json.loads(m.group(3)) if m.group(3) else ""
        except ValueError:
            continue
        entries.append({
            "line": i, "title": title, "medium": medium,
            "image": image, "show": m.group(4) == "true",
        })
    return entries


def cmd_list(entries, medium):
    shown = [e for e in entries
             if medium is None or e["medium"].lower() == medium.lower()]
    if not shown:
        print("No works found" + (f' in medium "{medium}".' if medium else "."))
        if medium:
            mediums = sorted({e["medium"] for e in entries})
            print("Mediums:", ", ".join(mediums))
        return 1
    current = None
    for e in shown:
        if e["medium"] != current:
            current = e["medium"]
            print(f"\n{current}")
        mark = "  " if e["show"] else "✕ "  # ✕ = hidden
        print(f'  {mark}{e["title"]}' + ("" if e["show"] else "   (hidden)"))
    visible = sum(1 for e in entries if e["show"])
    print(f"\n{visible} of {len(entries)} works visible on the site.")
    return 0


def cmd_set(entries, lines, path, title, image_part, change_all, value):
    matches = [e for e in entries if e["title"].lower() == title.lower()]
    if image_part:
        matches = [e for e in matches
                   if image_part.lower() in e["image"].lower()]
    if not matches:
        print(f'No work titled "{title}"'
              + (f' with image containing "{image_part}".' if image_part else "."))
        close = difflib.get_close_matches(
            title, [e["title"] for e in entries], n=5, cutoff=0.5)
        if close:
            print("Did you mean:", ", ".join(f'"{c}"' for c in close))
        return 1
    if len(matches) > 1 and not change_all:
        print(f'{len(matches)} works are titled "{title}":')
        for e in matches:
            state = "visible" if e["show"] else "hidden"
            print(f'  - {e["medium"]} · {e["image"]} ({state})')
        print("Re-run with --image <part-of-path> to pick one, "
              "or --all to change them all.")
        return 1

    word = "true" if value else "false"
    changed = 0
    for e in matches:
        line = lines[e["line"]]
        new_line, n = re.subn(r"show:\s*(?:true|false)", f"show: {word}",
                              line, count=1)
        if n and new_line != line:
            lines[e["line"]] = new_line
            changed += 1
        state = "shown" if value else "hidden"
        print(f'{state}: "{e["title"]}" ({e["medium"]})')
    if changed:
        # atomic write: temp file in same folder, then replace
        folder = os.path.dirname(os.path.abspath(path))
        fd, tmp = tempfile.mkstemp(dir=folder, suffix=".tmp")
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as fh:
                fh.writelines(lines)
            os.replace(tmp, path)
        except BaseException:
            if os.path.exists(tmp):
                os.unlink(tmp)
            raise
    visible = sum(1 for e in entries if e["show"]) + (
        changed if value else -changed)
    print(f"{visible} of {len(entries)} works now visible. "
          "Preview locally, then commit + push to publish.")
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="List, hide or show gallery works.")
    parser.add_argument("--file", help="path to gallery-data.js")
    sub = parser.add_subparsers(dest="command", required=True)

    p_list = sub.add_parser("list", help="list works (optionally one medium)")
    p_list.add_argument("medium", nargs="?", help='e.g. "Pen Drawings"')

    for name in ("hide", "show"):
        p = sub.add_parser(name, help=f"{name} a work by exact title")
        p.add_argument("title")
        p.add_argument("--image", help="only the entry whose image path "
                                       "contains this text")
        p.add_argument("--all", action="store_true",
                       help="change every entry with this title")

    args = parser.parse_args(argv)
    path = find_data_file(args.file)
    with open(path, encoding="utf-8") as fh:
        lines = fh.readlines()
    entries = parse_entries(lines)
    if not entries:
        sys.exit(f"No gallery entries found in {path}.")

    if args.command == "list":
        return cmd_list(entries, args.medium)
    return cmd_set(entries, lines, path, args.title, args.image,
                   args.all, value=(args.command == "show"))


if __name__ == "__main__":
    sys.exit(main())
