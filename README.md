# NAAP store

Online store for NAAP: clothes that fit India, in every size from XS to 5XL.

Built with React 19, TypeScript, Vite, Tailwind CSS and shadcn/ui.

## Open in Cursor

1. Unzip the folder.
2. In Cursor, choose **File > Open Folder** and pick `naap-store`.
3. Open the terminal (**View > Terminal**) and run:

```bash
corepack enable
pnpm install
pnpm dev
```

4. Open the link it prints, usually http://localhost:5173.

You need Node.js 20 or newer. If `corepack` isn't available, run `npm install -g pnpm` instead.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the site locally and reloads on every save |
| `pnpm build` | Type-checks and builds the production site into `dist/` |
| `pnpm preview` | Serves the production build locally |
| `pnpm lint` | Checks the code with oxlint |
| `pnpm bundle` | Builds the whole site as one HTML file, `naap-single-file.html` (helper: `scripts/single-file.mjs`) |

## Where things live

| To change | Edit |
| --- | --- |
| Products, prices, sizes, colours, product copy | `src/data.ts` (`PRODUCTS`) |
| NAAP ID size logic and size cut-offs | `src/data.ts` (`sizeFor`) |
| Steps shown in the two scroll films | `src/data.ts` (`FIT_STEPS`, `TRY_STEPS`) |
| Brand colours and fonts | `tailwind.config.js`, `src/index.css`, `index.html` (Google Fonts link) |
| Page title, description, icon and link preview | `index.html`; the preview image is `public/og.png` (1200 × 630) |
| Garment and artist print drawings | `src/svg-defs.ts` |
| Scroll film drawings and timing | `src/films/fit.ts`, `src/films/tryon.ts` |
| Scroll engine (pinning and smoothing) | `src/lib/engine.ts` |
| Page sections | `src/components/` (`Header` with offer bar, `Hero`, `Shop` with category banners, `Films`, `SizeFinder`, `Closing`) |
| Try-on panel | `src/components/TryOn.tsx` |
| Bag and checkout | `src/components/BagSheet.tsx`, `src/bag.tsx` |

## Not connected yet

- **Payments and orders.** Checkout checks the form and shows an order number, but nothing is sent anywhere. Connect Razorpay or Shopify in `BagSheet.tsx` (`placeOrder`).
- **WhatsApp group sign-ups.** The form in `Closing.tsx` (`Join`) only shows a confirmation.
- **AI try-on.** `TryOn.tsx` is a manual preview: the shopper drags and resizes the tee over their photo. FASHN's try-on API needs a small server so the API key stays private.
- **NAAP ID sizes** come from an estimate in `sizeFor`. Replace the cut-offs with the India Size Chart table.
- **Cash on delivery fee** is set to ₹49 in `BagSheet.tsx` (`COD_FEE`). Show it next to the price before checkout, not only in the bag.
- **Product photos and product pages.** Products are drawings and there is no page per product yet.
- **Policy pages and business details** (privacy, terms, shipping, returns, contact, grievance officer) are not written yet.

## Deploy

Vercel or Netlify: build command `pnpm build`, output folder `dist`.

Once the site has its domain, change `content="/og.png"` in `index.html` to the full address (for example `https://naap.in/og.png`). WhatsApp and Instagram only show link previews for a full address.
