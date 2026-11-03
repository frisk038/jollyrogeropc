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
(**case-sensitive** — GitHub Pages will 404 on `.png` when the file is `.PNG`). Leave
`name` as `""` and the page shows the flag with no caption.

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
