# Jolly Roger

Shows a random One Piece jolly roger on every visit. Plain HTML, CSS and JS — no build step, no dependencies.

## Files

| Path | Role |
| --- | --- |
| `index.html` | Page markup |
| `index.css` | Styles |
| `index.js` | Picks and displays a random flag |
| `assets/rogers.json` | List of flags: `file` + `name` |
| `data/` | The images |

## Adding or renaming a flag

Edit `assets/rogers.json`. Each entry needs the exact filename as it appears in `data/`
(**case-sensitive** — GitHub Pages serves these verbatim and will 404 on a mismatch).
Leave `name` as `""` and the page shows the flag with no caption.

Two things to keep in mind:

- **Keep filenames opaque.** They are random UUIDs on purpose: the image `src` is visible
  in the page, so a name like `equipage-du-roux.webp` would give the answer away before
  the reveal button is clicked.
- **Images are WebP**, re-encoded with `cwebp -q 90` at their original pixel size. That
  took the set from 11 MB to 644 kB with no visible change (these are flat-colour
  drawings, which PNG stores very inefficiently). To add one:

  ```sh
  cwebp -q 90 nouveau-drapeau.png -o data/$(uuidgen).webp
  ```

## Run locally

Needs a server, because `index.js` fetches the JSON:

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

The site lives at the repo root, so no workflow is needed:

1. Commit and push to `main`.
2. Repo **Settings** → **Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. It goes live at `https://frisk038.github.io/jollyrogeropc/`.
