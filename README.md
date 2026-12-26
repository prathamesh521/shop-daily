# Almirah: ecommerce frontend

A demo home-goods store built with React, TypeScript, React Router and Vite. Plain CSS, no UI library.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check and production build in dist/
npm run preview    # serve the production build
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/shop` | All products, search results, sale, new in |
| `/categories`, `/category/:slug` | Categories and one category |
| `/product/:slug` | Product, with colours, quantity and reviews |
| `/wishlist` | Saved products |
| `/cart` | Cart and promo code (`SHELF10` gives 10% off) |
| `/checkout` | Address, delivery and payment, as guest or signed in |
| `/order/:orderId` | Order confirmation |
| `/sign-in`, `/sign-up`, `/forgot-password` | Account access |
| `/account` | Overview, orders, order details, addresses, settings (sign-in required) |
| `/about`, `/help`, `/contact`, `/privacy`, `/terms` | Information |

## Where things are

```
src/
  config.ts       Store name, currency, delivery fees, promo codes
  types.ts        Shared types
  data/           Categories and products
  context/        Auth, shop (cart, wishlist, orders) and toast state
  hooks/          Form and localStorage helpers
  lib/            Pricing, validation, formatting
  components/     Shared UI
  pages/          One file per page or group of pages
  styles.css      All styles. Colours are variables at the top.
```

## Before you go live

There is no backend. Everything is saved in the browser's localStorage.

- **Accounts:** `context/AuthContext.tsx` keeps passwords as plain text in the browser. Replace those functions with calls to your backend.
- **Password reset:** the demo skips the emailed link. A live site must send one.
- **Payment:** nothing is charged. Add your provider in `pages/CheckoutPage.tsx`, and recalculate prices, discounts and stock on the server.
- **Products:** replace `data/catalog.ts` with your own data. Pictures are SVG drawings in `components/ProductArt.tsx`; swap in photos there.
- **Text:** the privacy, terms, delivery and returns pages are examples.
- **Hosting:** send all paths to `index.html`, or page reloads will return 404.
