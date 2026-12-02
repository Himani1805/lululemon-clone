# Lululemon Clone

**Current live:** https://lululemon-clone-chi.vercel.app

> **Disclaimer:** This is a student front-end learning project. It is not the official lululemon store and is not affiliated with, endorsed by or connected to lululemon athletica inc. Nothing is for sale, there is no sign-up or real checkout, and no personal or payment data is collected. Product names and images belong to their respective owners and are used only for UI practice.

## About

A front-end study clone inspired by Lululemon's shop experience. It recreates the homepage hero, Wunder product lineup, category tiles, gifts sections, header/footer, and a demo shop flow (cart, wishlist, demo checkout). The official logo is not used; the site shows a "lululemon clone · DEMO" text wordmark and a disclaimer banner on every page.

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

**Deploy name:** pick a project name that does **not** contain the brand name (for example `activewear-shop-demo`). Domains like `lululemon-*.vercel.app` can be flagged by Google Safe Browsing as brand impersonation.

Change: Vercel → Project → Settings → General → Project Name → new name → Redeploy.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |
| `npm run lint` | ESLint |
