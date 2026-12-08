# NEXTECH — Premium Gaming & Retro Hardware

A React + Vite storefront for gaming PCs, components, accessories, and retro
hardware, rebuilt from a static site while keeping the original dark neon look.

![NEXTECH storefront](https://github.com/user-attachments/assets/056a647c-92ba-4a58-9b18-5baab583742a)

## Stack

React 18 · React Router 6 · Vite 5 · Bootstrap 5 · Font Awesome 6

## Run

Requires Node.js 18+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

`/` home · `/pcs` · `/components` · `/accessories` · `/product/:id` · `/retro` ·
404. Deep links work in production via the included `vercel.json`.

## Features

- **Catalog filtering** — OR within a group, AND across groups, with live counts.
- **Dual-handle price slider** — $ min/max inputs, preset chips, 150 ms debounce.
- **Collapsible filters** — top 5 by count with "Show more", header count badges,
  and dimmed zero-result options.
- **Active-filter chips** — remove individual filters or clear all; sticky sidebar.
- **Responsive product grid** — 4/3/2/1 columns with real product photos.
- **Search, product pages, persistent cart, light/dark mode, and a Retro Zone.**

## Catalog

Products live in `src/data/products.js`. Product photos are mapped by `id` in
`src/data/productImages.js` and served from `public/images/products/`.

## Deploy

Ready for Vercel or any static host — configure a fallback rewrite to
`index.html` for SPA routing.

## Credits

Original static site by **Ahmed Belgacem** and **Amine BenHamida**; rebuilt as a
React application.
