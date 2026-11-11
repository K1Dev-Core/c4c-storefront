# Shopify Supply Performance Pack — local bundle workbench

This is a separate project; it does not modify the existing reconstruction.

The production response and **512 referenced asset URLs cached into 454 files (about 112 MB)** are stored in `public/`. This includes the built route chunks, shared React/Hydrogen chunks, CSS, font files, product/lifestyle images, shader assets, and 3D model assets. The page uses local JS/CSS/media files. Product loader and cart requests are proxied to Shopify so the production bundle can hydrate and its Quick View/cart interactions continue working.

The downloaded code is production compiled, not Shopify's original source repository. The page route chunk and collection CSS have been formatted for direct editing; most small shared chunks have too. Large third-party runtime files such as Three.js and PhotoSwipe remain as shipped.

## Edit the collection

- Main page component bundle: `public/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/collections.performance-pack-3fzBBM3m.js`
- Collection styles: `public/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/performance-pack-C0saIGxt.css`
- Shared site styles: `public/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/app-euU8TNsx.css`
- Saved original response: `captured-performance-pack.html`

`public/index.html` is the local-asset version of the captured response. `download_bundle.py` can fetch the production bundle again; rerunning it overwrites local bundle edits.

## Run

```sh
npm run dev
```

Open <http://localhost:4173/collections/performance-pack>. The original page's loader/cart actions and uncached dynamic asset references require an internet connection.
