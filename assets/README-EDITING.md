# Editing your website — Shades by Kiran

You only ever need to touch **two files**. Everything else is layout code.

| What you want to change | File |
|---|---|
| Any writing on the site | `assets/content.js` |
| Which drawings appear, their titles/mediums | `assets/gallery-data.js` |

Open them in VS Code. Edit, save, preview (below), then publish (below).

---

## Hide / remove a drawing

Open `assets/gallery-data.js`, find the drawing's line, and change
`show: true` to `show: false`:

```js
{ title: "Sage", medium: "Cartoon", image: "...", thumb: "...", width: 744, height: 1200, show: false },
```

That's it. The drawing vanishes from the gallery, the counts, the filter
chips and the enlarged view. Nothing is deleted — set it back to `true`
any time. (To remove it permanently, delete the whole line instead.)

**Easier, from the terminal** (run inside the site folder):

```bash
python3 assets/tools/gallery.py list            # every work, hidden ones marked
python3 assets/tools/gallery.py list Cartoon    # only one medium
python3 assets/tools/gallery.py hide "Sage"     # hide by exact title
python3 assets/tools/gallery.py show "Sage"     # bring it back
```

If two works share the same title, the script refuses to guess and shows
you both — re-run with `--image <part-of-file-path>` to pick one, or
`--all` to change every match.

## Rename a drawing / change its medium

In `assets/gallery-data.js`, edit `title: "..."` or `medium: "..."` on its
line. Spell a medium exactly like the other entries of that medium
(e.g. `"Pen Drawings"`), otherwise a new filter chip appears for it —
which is also how you create a brand-new medium.

## Add a new photo

1. Put the image in `assets/gallery/<medium-folder>/`
   (folders: `paintings`, `colour-pencil`, `graphite-charcoal`,
   `pen-drawings`, `sanguine`, `pastels`, `digital-works`, `cartoon`,
   `lenticular` — or make a new folder for a new medium).
   Web size is best: longest side ≈ 1200px, `.jpg`.
2. Optional, for fast loading: put a small copy (longest side ≈ 640px)
   at the matching path under `assets/gallery-thumbs/<medium-folder>/`.
   If you skip this, point `thumb:` at the same file as `image:`.
3. In `assets/gallery-data.js`, copy any entry line, paste it under the
   right medium heading, and change the values:

```js
{ title: "New Portrait", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/new-portrait.jpg", thumb: "assets/gallery-thumbs/pen-drawings/new-portrait.jpg", width: 900, height: 1200, show: true },
```

`width`/`height` are the image's pixel size, used only to reserve space
while it loads. If you don't know them, delete `width: ..., height: ...,`
from the line — the site still works.

Entries appear in the order listed within each medium, so paste a new
entry at the top of its medium to show it first.

## Edit any writing

Open `assets/content.js`. Every heading, paragraph, price and button
label is there, grouped by section (`hero`, `story`, `gallery`,
`editions`, `science`, `commissions`, `footer`).

- Change the text between the quotes; keep the quotes and the comma.
- `\n` in a heading = new line: `heading: "Where the two\nworlds meet"`.
- Paragraphs are lists — each `"..."` line is one paragraph. Copy a line
  to add a paragraph; delete a line to remove one.
- Price lives at `editions.shivaBuddha.price`. Your Instagram link is
  `instagramUrl` at the top — changing it updates every Instagram link.

Example — change the ShivaBuddha price:

```js
price: "₹350 including shipping",
```

## Preview on your computer

From inside the site folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Refresh after each
save. (Opening `index.html` by double-clicking also mostly works, but
the local server matches the published site exactly.) Press `Ctrl+C`
in the terminal to stop the server.

## Publish the update (GitHub Pages)

Once the site folder is a GitHub repo with Pages enabled:

```bash
git add -A
git commit -m "Hide Sage, update price"
git push
```

The live site updates itself, usually within a minute.

## Undo a mistake

- Not yet committed: `git restore assets/content.js` (or whichever file)
  throws away your edits and restores the last committed version.
- Already pushed: `git revert HEAD` then `git push` undoes the last
  change while keeping history clean.
- A drawing hidden by accident: `python3 assets/tools/gallery.py show "Title"`.
