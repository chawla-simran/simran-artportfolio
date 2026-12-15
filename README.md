# Simran Chawla: Art Portfolio

A personal portfolio site for the films, scripts and photography of Simran Chawla. It's a small static site built with plain HTML, CSS and JavaScript: no framework, no build step, no dependencies to install.

The look is meant to be clean, minimal and a little cinematic: deep navy, warm beige and a muted brass accent, with a letterbox-style curtain that parts when the site first opens.

## Sections

| Tab | What's in it |
| --- | --- |
| **Home** | Name, an optional "about" blurb and photo, and a Featured Work strip (one film plus four photos) |
| **Films** | Split into *Student Filmmakers Association* work (with role and description) and *Personal* work. Click a film to watch it in a pop-up player |
| **Scripts** | Downloadable PDFs, each with a thumbnail, title and description |
| **Photography** | Photos grouped under category headings (Architecture, Interiors, Sculpture, and so on) |
| **Gallery** | A free-form image gallery |

## How it works

The whole site is one HTML page. Each tab is a `<section>` that is shown or hidden based on the URL hash (`#films`, `#photography`, ...), so there's no server-side routing and it works on any static host.

All of the content lives in a single data file, so the code and the work are kept separate:

- `content.js` defines one global `SITE` object: name, email, featured work, films, scripts and photo groups.
- `main.js` reads `SITE` and builds each page with small DOM helpers. Tabs are rendered lazily the first time they're opened.
- `style.css` holds all styling, driven by a handful of CSS variables.

A photo group in `content.js` looks like this:

```js
{
  title: "Architecture",
  photos: [
    { src: "assets/photography/arles-arches.jpg", alt: "Arches of the Arles amphitheatre in late golden light" },
  ],
}
```

and a film is just a title and a YouTube link:

```js
{ title: "Video Introduction", url: "https://youtu.be/UBm_fAgxfGQ" }
```

### Details worth knowing

- **Films** aren't self-hosted. Thumbnails come straight from YouTube (the code falls back to a smaller size when a high-resolution one doesn't exist), and playback uses the privacy-friendly `youtube-nocookie.com` embed.
- **Pop-ups** (the video player and the full-size photo viewer) use the native `<dialog>` element, so focus handling and the Escape key work without extra code.
- **Photos** are resized to roughly 2000px on the long side, and image metadata (including location data) is stripped before they go in the repo.
- **Accessibility:** every photo has alt text, interactive items are real buttons and links, the current tab is marked with `aria-current`, and the opening animation is skipped for visitors who prefer reduced motion.
- **Responsive:** layouts use CSS grid and columns, and the photo grids reflow down to a phone-sized screen.

## Project structure

```
.
├── index.html        # page shell: header, tab sections, footer, pop-up dialog
├── style.css         # design tokens (colors, fonts) and all styles
├── main.js           # rendering, tab routing, video and photo pop-ups
├── content.js        # all of the site's content (films, photos, scripts, text)
└── assets/
    ├── photography/  # photography images
    ├── gallery/      # gallery images
    └── scripts/      # script PDFs and their thumbnails
```

## Design

| | |
| --- | --- |
| Navy | `#0c1629` (background) |
| Beige | `#e8dcc4` (text) |
| Brass | `#b8924f` (accent) |
| Headings | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) |
| Body | [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) |

Fonts load from Google Fonts, with system serif and sans-serif fallbacks.

## Running it locally

There's nothing to install. Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

It's a plain static site, so it can be hosted anywhere that serves files (Cloudflare Pages, GitHub Pages, Netlify, and so on). No build command is needed, and the output directory is the repository root.

## Rights

All photographs, films and scripts shown on this site are © Simran Chawla and may not be reused without permission.
