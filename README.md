# NEXTECH — Premium Gaming & Retro Hardware

A React storefront for gaming PCs, components, accessories, and legendary retro
hardware. The project was migrated from a static HTML/CSS/JS site to a modern
Vite + React app while keeping the original dark neon design.

![NEXTECH storefront](https://github.com/user-attachments/assets/056a647c-92ba-4a58-9b18-5baab583742a)

## Tech stack

- [React 18](https://react.dev/)
- [React Router 6](https://reactrouter.com/)
- [Vite 5](https://vitejs.dev/)
- [Bootstrap 5](https://getbootstrap.com/) (layout and utilities)
- [Font Awesome 6](https://fontawesome.com/)

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Vite opens the app at `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Routes

| Route          | Page                                            |
| -------------- | ----------------------------------------------- |
| `/`            | Home — hero, categories, retro banner, featured |
| `/pcs`         | PCs & Laptops catalog                           |
| `/components`  | Components catalog                              |
| `/accessories` | Accessories catalog                             |
| `/product/:id` | Product detail template for every product       |
| `/retro`       | Retro Zone page                                 |
| `*`            | 404 page                                        |

Deep links work in development and production (`vercel.json` rewrites all
requests to `index.html`).

## Features

- **Advanced catalog filtering**
  - Filters are OR within a group and AND across groups, with live result counts.
  - Dual-handle price range slider (min + max) with synchronized `$` number
    inputs, quick preset chips (Under $1,000 / $1,000–$2,000 / $2,000+), and a
    debounced 150 ms results update.
  - Collapsible filter groups that show the top 5 options by result count, with
    a "Show more / Show less" toggle. Checked options always stay visible.
  - Count badges on group headers and dimmed options with zero results.
  - Removable active-filter chips above the grid plus a single "Clear filters"
    action and a sidebar "Reset filters (N)" button.
  - Sticky, scrollable sidebar on desktop.
- **Responsive product grid** — 4 columns on desktop, 3 on tablets, 2 on small
  screens, and 1 on phones, with every card showing an exact product photo.
- **Search** — navbar search overlay searches names, types, brands, tags,
  descriptions, and specifications.
- **Product details** — image carousel, specs, quantity selector, wishlist,
  share, service perks, and related products for every catalog item.
- **Persistent cart** — add/remove items, change quantities, and see the
  subtotal. The cart is stored in `localStorage`.
- **Light / dark mode** — theme preference is persisted.
- **Retro Zone** — dedicated retro page with its own neon grid theme and
  construction audio.

## Project structure

```text
.
├── index.html                 # Vite HTML entry + theme bootstrap
├── public
│   ├── images                 # Page images + per-product photos (products/)
│   └── sounds                 # Retro page audio
├── src
│   ├── components             # Navbar, footer, cards, filters, cart, search, etc.
│   ├── context                # Cart and theme providers
│   ├── data
│   │   ├── products.js        # Single source of truth for the catalog
│   │   └── productImages.js   # Maps each product id to its photo
│   ├── pages                  # Home, catalog, product, retro, 404
│   ├── styles                 # global, catalog, product, retro styles
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vercel.json
└── vite.config.js
```

## Editing the catalog

All products live in [`src/data/products.js`](src/data/products.js). Each entry
contains an `id`, category, pricing, rating, badges, images, description,
filter `tags`, and specification fields. Catalog pages, filters, search,
related products, and product routes all read from this file.

Product photos are mapped by product `id` in
[`src/data/productImages.js`](src/data/productImages.js) and served from
`public/images/products/`.

To add a product:

1. Add an entry to `PRODUCTS` with a unique `id` and a valid `category`
   (`pcs`, `components`, or `accessories`).
2. Add any new filter values under `tags` (see `FILTER_GROUPS`).
3. Drop the product photo in `public/images/products/` and add its path to
   `PRODUCT_IMAGES` in `src/data/productImages.js`.

## Deployment

The app is ready for Vercel or any static host. For Vercel, import the
repository — the included `vercel.json` handles SPA deep links. For other hosts,
configure a fallback rewrite to `index.html`.

## Credits

Original static site by **Ahmed Belgacem** and **Amine BenHamida**. Rebuilt as a
React application with the same visual design and expanded catalog,
filters, search, and product pages.
