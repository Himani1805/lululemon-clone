# Lululemon Clone

**Live (suggested rename):** https://lululemon-clone-studio.vercel.app  
**Current live:** https://lululemon-clone-chi.vercel.app

## About

A front-end study clone inspired by Lululemon's shop experience. It recreates the homepage hero, Wunder product lineup, category tiles, gifts sections, header/footer, and a working shop flow — without copying stock photos or branding assets.

**What's new in this version:** product catalog, product detail pages, cart, wishlist, sort/filter, responsive Chakra UI, and fixed Vite/Next mix (removed `next/image`).

## Features

- **Home:** hero sections, Wunder lineup, categories, gifts, footer
- **Shop:** `/shop` — filter Women / Accessories, sort by name / price
- **Product detail:** `/product/:id` — size, quantity, add to bag, wishlist
- **Cart:** `/cart` — quantity, remove, total, demo checkout → order placed
- **Wishlist:** `/wishlist` — saved items (localStorage)
- **Nav:** header promo, search placeholder, wishlist / bag icons
- **Data:** `src/data/products.js` (12 products) + `ShopContext` (localStorage)

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 6, React Router v7, Chakra UI 3, Axios-free (mock data) |
| Hosting | Vercel |

> **Note:** This is a learning clone. Product names/images are referencing the original site's CDN paths under `public/images` for design study. Trademark belongs to Lululemon Athletica Inc.

## Routes

| Route | Purpose |
|---|---|
| `/` | Home (Main + sections) |
| `/shop` | Filtered product list |
| `/product/:id` | Detail, size, qty, wishlist |
| `/cart` | Bag & checkout demo |
| `/wishlist` | Saved items |

## Project Structure

```text
lululemon-clone/
├── index.html
├── package.json
├── vercel.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── data/products.js
│   ├── context/ShopContext.jsx
│   ├── pages/ (Shop, Product, Cart, Wishlist)
│   ├── routing/AppRouter.jsx
│   ├── components/ (Header, Navbar, Footer, main_section/*)
│   └── assets/
└── README.md
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

- Build Command: `npm run build`
- Output: `dist`
- SPA rewrites in `vercel.json`

**Suggested deploy name:** `lululemon-clone-studio`

Change: Vercel → Project → Settings → General → Project Name → `lululemon-clone-studio` → Redeploy → `https://lululemon-clone-studio.vercel.app`

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |
| `npm run lint` | ESLint |
