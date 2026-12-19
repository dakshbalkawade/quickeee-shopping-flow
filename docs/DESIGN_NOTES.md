# Design notes — NOIR

## Intent
Build the final five moments of a purchase as one coherent retail experience. The concept is an independent streetwear label with an editorial, tactile visual language. The visual identity is deliberately not a generic commerce admin panel: it uses oversized type, asymmetric whitespace, restrained colour and product photography as the primary content.

## Visual system
- **Canvas:** warm paper (`#f4f1eb`) to soften the contrast and make the store feel printed/editorial.
- **Ink:** near-black (`#191917`) for high-contrast type and primary actions.
- **Signal colours:** acid lime for offer/confirmation cues; muted orange for active navigation and attention states.
- **Typography:** Space Grotesk for display and product titles, DM Sans for readable UI, DM Mono for compact metadata and commerce labels.
- **Motion:** small hover lift, image zoom, marquee, modal entrance and confirmation check. Reduced-motion preference is respected.

## Interaction decisions
- Size and colour selection happen before adding an item, so the bag never contains an unspecified variant. Existing size-only cart entries migrate to the product’s first listed colour.
- A size or colour can be changed in the bag without changing the quantity. If the new variant already exists, quantities merge instead of creating duplicate rows.
- Cart quantities, discounts and delivery recalculate from one source of truth after every edit.
- A coupon is evaluated against the discounted item subtotal; an invalidated coupon is removed if the bag falls below its minimum.
- The checkout payment action is disabled until the selected method and address are valid. Payment processing has a guard against repeated taps.
- The card form is explicitly a demo. It validates network, length, checksum and expiry, but does not transmit or persist credentials.
- The success receipt differentiates card/UPI paid amounts from COD amounts due on delivery.

## Trade-offs
The assignment allows any stack and mocks the backend. A zero-dependency browser implementation was chosen to minimise setup friction and keep every interaction inspectable. The catalogue, coupons and address are local sample data; no API or gateway is needed. Images and fonts are remote assets, so they need a network connection. The cart and demo address persist in LocalStorage; payment credentials do not.

## Further improvements
A real product catalogue API, multiple saved addresses, server-side coupon validation, inventory checks, richer focus management in the modal, visual regression tests and end-to-end tests on real mobile browsers would be the next steps. None is required to demonstrate the five-screen mock flow.
