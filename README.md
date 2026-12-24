# Shades by Kiran

The personal website of Kiran — scientist by profession, artist by passion. It presents his story, a gallery of artworks sorted by medium, small lenticular artwork editions, science-and-art work, and commission information.

This is a static website: one `index.html` file plus the `assets/` folder. There is no build step and no server-side code.

## Edit the site

- **Writings:** edit `assets/content.js`. Headings, paragraphs, prices, button labels, and the Instagram link are grouped by section.
- **Gallery:** edit `assets/gallery-data.js`. Set `show: false` to hide a drawing and `show: true` to bring it back. Titles and mediums can also be changed there.
- **Gallery helper:** from this folder, run commands such as:

  ```bash
  python3 assets/tools/gallery.py list
  python3 assets/tools/gallery.py hide "Sage"
  python3 assets/tools/gallery.py show "Sage"
  ```

- **Full editing guide:** see `assets/README-EDITING.md`, including how to add a new photo.

## Preview locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Press `Ctrl+C` to stop the server.

## Publish with GitHub Pages

1. Create a GitHub repository and push the contents of this folder to its `main` branch. Keep `index.html` at the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then save.
5. GitHub will provide the published address. For a project repository it will normally look like `https://USERNAME.github.io/REPOSITORY-NAME/`.

The site uses relative asset paths, so it works both at a domain/repository root and under a GitHub Pages project subpath. The empty `.nojekyll` file tells GitHub Pages to serve the files as-is.

## Publish future edits

After editing and previewing locally:

```bash
git add -A
git commit -m "Update website"
git push
```

GitHub Pages will update the live site after the push.
