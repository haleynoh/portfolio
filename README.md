# Portfolio — Static Site

A clean, dependency-free HTML/CSS version of your portfolio home page,
in the "Studio Index" direction (Columbia-blue accent).

## Directory

```
site/
├── index.html        ← Home (name, about, education, explore, contact)
├── research.html     ← Research page (stub — ready to fill)
├── design.html       ← Design page (stub — ready to fill)
├── travel.html       ← Travel page (stub — ready to fill)
├── css/
│   └── styles.css    ← ALL styling. Design tokens live at the top in :root
└── images/
    └── portrait.jpg  ← add your photo here (see below)
```

## Open it
Just double-click `index.html` — no build step, no server needed.

## Customize

**Text** — search/replace `Your Name`, `you@columbia.edu`, and the social
links (`href="#"`) in each `.html` file.

**Colors** — edit the tokens in `css/styles.css` under `:root`.
The whole palette is driven by:
- `--accent`      Columbia navy (#1D4E89) — buttons, links, section numbers
- `--accent-soft` soft blue tint (#DCE8F3) — chips, photo backing
Change these two and the site re-themes everywhere.

**Photo** — drop your image at `images/portrait.jpg`, then in `index.html`
replace the placeholder:
```html
<div class="photo photo--empty">Add images/portrait.jpg</div>
```
with:
```html
<img class="photo" src="images/portrait.jpg" alt="Portrait of Your Name">
```

## Porting to Next.js later
- `:root` tokens map directly to your `tailwind.config` theme colors.
- Each `.html` becomes a route (`app/page.tsx`, `app/research/page.tsx`, …).
- The repeated `<nav>` / `<footer>` become shared components.
- Fonts (Geist / Geist Mono) are already Vercel's — swap the Google Fonts
  `<link>` for `next/font/google` (or `geist` npm package).
