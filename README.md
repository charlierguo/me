# Charlie Guo Personal Site

A static personal site with five routes:

- `/`
- `/about/`
- `/work/`
- `/writing/`
- `/contact/`

## Structure

- `index.html` and route folders contain the page shells
- `assets/content.js` holds the curated site content
- `assets/app.js` renders shared modules and reusable cards
- `assets/styles.css` defines the visual system

## Local preview

Run a simple static server from the repo root:

```bash
python3 -m http.server 4173
```

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/).
