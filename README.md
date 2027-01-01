# MHMD Store

A small storefront built with React: a product grid fed from a JSON file, a cart with
quantity controls, and a checkout that writes a real order record.

![Products page](docs/screenshot-products.png)

## What it does

- **Catalogue** at `/products`. Thirty products read from `src/data/products.json`, with a
  category filter. Each card shows price, rating and stock.
- **Cart** at `/cart`. Quantity steppers capped at the product's stock, a remove button, and
  totals computed from price times quantity. The cart is saved to `localStorage`, so it
  survives a reload.
- **Checkout** at `/checkout`. An order summary listing every item, its quantity, its line
  total and the order total. Placing the order writes an order record to `localStorage` and
  routes to `/order/:id`, which confirms the order.
- **Deep links work.** `vercel.json` rewrites every path to `index.html`, so opening
  `/products`, `/cart` or an order confirmation URL directly loads the app instead of
  returning a 404.

There is no backend and no payment provider. Nothing is charged and nothing ships. The
"Place order" button writes a record in your browser and shows it back to you.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 18 |
| Routing | React Router 6 (`BrowserRouter`) |
| Build | Vite 5 |
| Styling | One hand-written CSS file, `src/styles.css` |
| State | React context + `localStorage` |
| Tests | `node:test` for the cart math |

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build into dist/
npm run preview    # serve the build at http://localhost:4173
npm test           # cart math tests
```

## How the money works

The cart math lives in `src/lib/cart.js` as plain functions, separate from React, so it can
be tested directly. Amounts are converted to whole cents before multiplying and adding, which
keeps totals from picking up floating point drift at larger quantities.

Two values are demo constants, both exported from that file and both labelled in the cart UI:

- `FLAT_SHIPPING = 5` — a flat $5 shipping charge.
- `FREE_SHIPPING_OVER = 50` — shipping is free once the subtotal reaches $50.

There is no discount line. Change either constant and the cart, checkout and confirmation all
follow.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/products` | Catalogue |
| `/cart` | Cart |
| `/checkout` | Order summary and place order |
| `/order/:orderId` | Order confirmation |
| anything else | 404 page inside the app shell |

## Deploy

The repo is ready for Vercel, which detects Vite and builds to `dist/`:

```bash
npx vercel --prod
```

`vercel.json` contains the single rewrite that makes the client-side routes work on a direct
visit. Any static host works too, as long as it falls back to `index.html` for unknown paths.

**Live demo:** not deployed yet. The link goes here once the first deploy runs.

## Project layout

```
src/
  App.jsx              route table
  main.jsx             entry: router + cart provider
  styles.css           all styling
  components/          layout, navbar, footer, product card, scroll reset
  context/             cart provider and useCart hook
  data/products.json   the 30 products
  lib/cart.js          cart math (pure functions, tested)
  lib/format.js        currency formatting
  lib/orders.js        order records in localStorage
  pages/               Home, Products, Cart, Checkout, OrderConfirmation, NotFound
tests/cart.test.js     cart math tests
public/products/       product images
docs/                  README screenshots
```

## Cart page

![Cart page](docs/screenshot-cart.png)

## A note on the history

This repo used to hold only the build output of an earlier version of this app. The source
here was rebuilt as a clean Vite project: same idea (React, React Router, products from JSON,
cart with quantities), with the routing, the cart math and the checkout made real, and the
stray template copy and dead links removed.
