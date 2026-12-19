# NOIR — Shopping Flow

A responsive, five-screen shopping experience created for the Quickeee Software Development Intern engineering assignment.

**Store concept:** NOIR — considered streetwear and everyday objects.  
**Stack:** Vanilla JavaScript (ES modules), HTML5, CSS3, browser LocalStorage. No framework, build step, backend, payment gateway, or third-party runtime dependency.

**Live demo:** https://cute-narwhal-9c7069.netlify.app/  
**Public source:** https://github.com/dakshbalkawade/quickeee-shopping-flow

## Run locally

Requirements: Python 3 (or any static file server) and a modern browser.

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173).

Run the commerce logic tests:

```bash
npm test
```

The project has no npm runtime dependencies. `package.json` only provides convenience scripts.

## The five screens

1. **Product listing** — 12 products; product image, brand, name, current price, MRP and discount; category filters; search; sort by price ascending/descending and discount; selectable size and colour variants; live bag count; image loading and empty search states.
2. **Bag** — editable quantities and size/colour variants, line-specific remove action, MRP total, product discount, coupon discount, delivery fee, payable total, free-delivery progress, applied coupon removal, empty bag state.
3. **Coupons** — five offers split into available/unavailable based on current item subtotal; flat and capped percentage offers; minimum order, expiry, unlock gap, manual code entry and validation; one active coupon at a time.
4. **Checkout** — editable/addable mock delivery address; UPI app options and UPI ID validation; card number grouping, Visa/Mastercard/RuPay detection, expiry/CVV/name validation; popular net-banking quick picks plus more banks; COD restricted to orders below ₹5,000; sticky order summary (desktop side panel and compact mobile total bar) and disabled-until-valid pay action; simulated processing state blocks repeat taps.
5. **Success** — confirmed order reference, amount paid / amount due on delivery, payment method, date/time, item summary and estimated delivery; continue shopping clears cart and coupon.

## Design direction

NOIR uses an editorial streetwear direction rather than a conventional marketplace template: warm paper surfaces, near-black typography, acid-lime accents and a restrained orange signal colour. Space Grotesk carries display hierarchy, DM Sans handles interface copy, and DM Mono is used for labels, prices and metadata. Product photography is intentionally large and quiet. The layout shifts from a four-column desktop product grid to two columns on mobile; cart and checkout summaries stack below the primary content on narrow screens.

The UI favours small, legible labels and clear hierarchy over decorative dashboards. The recurring numbered progress strip makes the flow visible, while the order ticket gives the success state a tangible receipt-like finish. Reduced-motion preferences are respected.

## Commerce rules

- All amounts are displayed in Indian rupees with Indian digit grouping.
- Delivery is free when the post-coupon amount is above ₹999; otherwise it is ₹49.
- Coupon eligibility is evaluated against the item subtotal after product discounts and before delivery.
- Only one coupon can be active. If cart edits make its minimum spend invalid, it is automatically removed.
- Percentage coupons respect their stated maximum discount.
- COD is allowed only when the payable amount is strictly below ₹5,000.
- Card details exist only in in-memory form state for this mock interaction; they are never written to LocalStorage or sent to a server.
- Cart and mock delivery address are persisted in LocalStorage.

## Architecture

- `index.html` — document shell and font/style loading.
- `src/style.css` — design system, screen layouts, responsive breakpoints and reduced-motion treatment.
- `src/app.js` — screen rendering, delegated interactions, state and local persistence.
- `src/commerce.js` — pure pricing and payment-validation helpers.
- `tests/commerce.test.js` — unit tests for currency formatting, discount maths, coupon caps, delivery threshold, UPI validation, card network detection, expiry and COD eligibility.

## Mock data and safety

The catalogue, coupon rules and saved address are sample data. The payment flow is simulated with a short processing state; it does not contact a payment provider. Do not enter real payment credentials. The sample saved address is fictional, editable demo content.

Product and editorial images are loaded from Unsplash image URLs. An internet connection is required for those remote images and Google Fonts; the shopping logic itself runs locally.

## Accessibility and responsive behaviour

- Semantic buttons and labelled form inputs are used for primary actions.
- Visible keyboard focus styles are defined.
- Dialogs expose `role="dialog"` and `aria-modal` and close with Escape.
- Product images have descriptive alt text; decorative icons are hidden from assistive technology by virtue of being inline SVG without separate labels.
- Tap targets, contrast and responsive layouts are considered for small screens.
- `prefers-reduced-motion` disables non-essential motion.

## QA performed

- JavaScript syntax checked with `node --check src/app.js`.
- Commerce unit tests: `node --test tests/commerce.test.js` (14 passing, including size/colour variant parsing, legacy cart migration and cart quantity updates).
- Static server smoke check: `python3 -m http.server 4173` returns the app shell.

A full manual browser/device pass and the final screenshots/video should be captured on the submission machine before sending the assignment. External image/font loading depends on network availability.

## Deployment and submission

This is a static site. It can be deployed by importing the repository into Netlify or Vercel with the project root as the publish/output directory; no build command is required. For Netlify Drop, drag the project folder contents into the deploy area. Keep the repository public for review.

See `docs/PUBLISH.md` for the exact GitHub and deployment steps. Capture the five screens at desktop and mobile widths and record a 1–2 minute walkthrough covering: listing/filter/sort/add variant → bag quantity/price/free-shipping → coupon apply → checkout payment validation → mock success. Include those assets in the final reply to Quickeee along with the public repository and live URL.

## Thought process and trade-offs

The brief rewards a smaller, polished and correct core over a large unfinished feature set. The implementation therefore prioritises the five required screens, totals synchronisation, validation, responsive layout and persistent bag state. It intentionally avoids a backend, real gateway, authentication, inventory service and unnecessary UI dependencies. A zero-dependency browser implementation keeps the project easy to run and review. With more time, I would add a more comprehensive address book, saved masked payment instruments (never raw card data), automated end-to-end tests across viewport sizes, and locally bundled/optimised product photography.
