# Simran Chawla: portfolio site

Plain HTML, CSS and JavaScript. No build step, no installs.

## Files

- `content.js`: **the only file you edit** to add films, scripts, photos, your about text, and email
- `index.html`, `style.css`, `main.js`: the site itself
- `assets/scripts/`, `assets/photography/`, `assets/gallery/`: put your PDFs and images here

## Preview on your computer

Double-click `index.html`. That's it.

## Adding things

**A film:** copy one block in `content.js`, paste the YouTube link into `url`, change the title (and role/description for SFA films). The thumbnail is pulled from YouTube automatically.

**A script:** drop the PDF and a thumbnail image into `assets/scripts/`, then uncomment and fill in the example block under `scripts`.

**Photos:** drop images into `assets/photography/` (or `assets/gallery/`), then add one line per image:

```js
{ src: "assets/photography/street-01.jpg", alt: "Short description" },
```

Tip: resize photos to about 2000px on the long side before adding them so the site loads fast.

## Put it on GitHub (git)

```bash
cd portfolio
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

(Create the empty `portfolio` repo on github.com first.)

## Publish with Cloudflare

1. In the Cloudflare dashboard, go to **Workers & Pages** and create a new Pages project by connecting to Git. Pick your GitHub repo.
2. Build command: leave empty. Output directory: `/` (the root).
3. Deploy. You'll get a free `*.pages.dev` address right away.
4. Under the project's **Custom domains**, add the domain you bought. If it was bought through Cloudflare, the DNS setup is automatic.

After that, every time you edit `content.js` or add images and `git push`, the site updates itself.
