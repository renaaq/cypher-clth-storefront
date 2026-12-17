# CYPHER CLTH — Storefront

Custom e-commerce storefront for **CYPHER CLTH**, a Uruguayan streetwear brand. Built from scratch, with no Shopify and no templates, and **live in production** with real sales:
**[cypherclth.com](https://cypherclth.com)**

This repository is the **public frontend** of the store. The production project also includes a database, payments, transactional emails and an admin panel. Those parts live in a private repository, and here they are replaced by a small mock catalog, so the same pages and components run with `npm install && npm run dev`.

![Home](docs/screenshots/01-home.jpg)

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **React 19** + **TypeScript** (strict, no `any`)
- **Tailwind CSS v4** with design tokens in `@theme`
- ESLint + Prettier
- Production only (not in this repo): Postgres on Neon + Prisma, Mercado Pago, Resend, Vercel

## What's here

| Page | What to look at |
|---|---|
| `/` | Full-screen hero, *Last Drop* section, lookbook carousel with scroll-snap on mobile |
| `/shop` | Product grid with a front/back cross-fade on hover |
| `/producto/[slug]` | Gallery, size and color picker, sold-out states, size guide, accordions |
| Cart | Slide-in panel with a focus trap; the cart is revalidated on the server before it is shown |
| `/checkout` | Form with inline validation and delivery options (payment is disabled in this demo) |
| `/colecciones`, legal pages | Editorial layouts that reuse the same components |

<table>
  <tr>
    <td><img src="docs/screenshots/03-shop.jpg" alt="Shop"></td>
    <td><img src="docs/screenshots/04-product.jpg" alt="Product page"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/05-cart.jpg" alt="Cart panel"></td>
    <td><img src="docs/screenshots/06-checkout.jpg" alt="Checkout"></td>
  </tr>
</table>

<p>
  <img src="docs/screenshots/07-home-mobile.jpg" alt="Home on mobile" width="260">
  <img src="docs/screenshots/08-product-mobile.jpg" alt="Product on mobile" width="260">
</p>

## Frontend decisions

- **Design system first.** Colors, typography and component rules are documented in [`DESIGN.md`](DESIGN.md) and applied across the site with Tailwind CSS. The system uses one typeface (Archivo), four brand colors and square corners everywhere.
- **Built for mobile and desktop.** Every page was designed and checked on phone and desktop screen sizes.
- **Accessibility.** Large touch targets, a menu and cart that can be used with the keyboard (Esc closes them), and a carousel that pauses when you hover or focus it.
- **Prices and stock come from the server.** The cart saved in the browser only stores which products and how many. Prices, discounts and stock are always checked on the server (`lib/queries/cart.ts`).
- **One place to format prices.** Prices are stored in cents and shown through a single function (`formatPrice` in `lib/format.ts`), so they look the same everywhere.

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

The mock catalog lives in `lib/demo/catalogo.ts`. The functions in `lib/queries/` return the same data shapes as the Prisma queries used in production, so the pages and components are identical.

## How it was built

I built this project using **Claude Code** as my AI pair programmer. I defined the product, the design system and each task with its acceptance criteria. Then I worked through the store task by task, reviewing and testing each change in the browser before deploying. The production store is deployed on Vercel with its own domain and DNS on Cloudflare.

## Credits

Built by **Renato López**: [GitHub](https://github.com/renaaq) · [LinkedIn](https://linkedin.com/in/renato-lopez-ee727b20309)

The code is shared for portfolio purposes. The brand name, logos and photos belong to CYPHER CLTH and are not licensed for reuse.
