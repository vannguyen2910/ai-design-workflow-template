# Known gaps

## Not built
- Browsing, bags, sign up, account and order history (see `archive/`).
- Editing quantity or removing items in the cart.
- Payment failure, PayPal and bank confirmation, offline.
- Delivery area, time slots, opening hours, weight limit.
- Weekly subscription on the cart (Figma "Your Cart").
- Trailing icons in text fields: calendar, clock, card (Figma "Delivery type", "Payment method").
- Owner decisions still open from `docs/figma/screen-diff.md`: form layout and titles, bags in the cart, where Total sits, button texts, date format.

## Library limits
- `HorizontalItem`, `HorizontalCard`, `CardSlider` and `ActionBottomBar` are patched in the local copy only (`design-system/library/patch-library.js`). Figma and the library's source do not have the change.
- The heart on `BuyBar` is a picture, not a button.
- `NavBar` does not show the cart count on screen; the library places its badge off screen. The link name has it.

## Component defects, not fixed
- Dark mode: the page stays light (Figma's dark `background-neutral` is see-through), and the search, stepper icons, fields and bottom nav stay white.
- The library's text field places an empty 40 px box at a fixed spot, which pushed the page wider than 320 px. `.field` now clips it. If trailing icons are ever drawn (see Not built), position them again.
- `NavBar` tap areas are equal fifths and drift a few px from the drawn items.
- Search: the caret starts over the magnifier icon.
- With both `tab` and `bar`, a focused field can sit under the bar.
- `Browse` treats `false` as content; pass an array.
- A long header title may still be clipped by the library's top bar.
- `HomeBar` asks for an avatar image that does not exist; Notice icons are faint in light mode.

## Contrast
- In light mode `--primary-main` and `--error-main` now use the dark shades (end of `tokens.css`). Figma still has the lighter colours.
- Only the pairs listed on design-system.html are measured; success, warning and info text are not.

## Placeholder
- Items, order number and QR code are sample data.
- "Today" is fixed at 18 July 2026.

## Not checked
- Keyboard pass done 19 Dec 2026 with real Tab presses at 390px on Check out, Delivery type and Payment: order is logical and every stop has a focus ring. Cart and Order placed have one or two controls and were checked only by script. Not checked: arrow keys inside radio groups, and Enter on Delivery type with a bad date.
- Screen reader use; One View compared side by side with Figma.
- Widths checked 19 Dec 2026 by measurement, not by eye on a real phone: 320, 360, 390 and 768 px, all five screens, with a very long delivery address. No sideways scroll (test in `flow.html`). The layout is one column of at most 390px, centred on wider windows; there is no tablet or desktop layout. Below 320px and landscape phones are not checked. A long address is cut with "…" inside its field.
- Not published.

## Undecided
- Every `[to confirm]` in `patterns/`.
