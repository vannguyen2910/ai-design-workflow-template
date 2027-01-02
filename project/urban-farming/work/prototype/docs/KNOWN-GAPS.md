# Known gaps

## Not built
- Browsing, bags, sign up, account and order history (see `archive/`).
- Editing quantity or removing items in the cart.
- Payment failure, PayPal and bank confirmation, offline.
- Delivery area, time slots, opening hours, weight limit.
- Weekly subscription on the cart (Figma "Your Cart").
- Trailing icons in text fields: calendar, clock, card (Figma "Delivery type", "Payment method").
- Owner decisions still open from `docs/figma/screen-diff.md`: form layout and titles, bags in the cart, where Total sits, button texts, date format.

## Component defects, not fixed
- MUI icons are not vendored (the UMD has none): `ICONS` in `components/base.js` holds a few simple outline paths.
- Dark mode: re-check every screen after the MUI move; the theme follows `[data-theme="dark"]`, the screens have not all been looked at.
- `Browse` treats `false` as content; pass an array.
- With both `tab` and `bar`, a focused field can sit under the bar.

## Contrast
- In light mode `--primary-main` and `--error-main` now use the dark shades (end of `tokens.css`). Figma still has the lighter colours.
- Only the pairs listed on design-system.html are measured; success, warning and info text are not.

## Placeholder
- Checkout, 17 screens: the catalog has nine products that reuse two photos, and all cost €20,00 per kg (a piece is an eighth of that). The original's Activities and Favourite tabs, Continue with Google, Log in, the personal information, payments, notifications, privacy, FAQs and contact rows, Skip this week and the subscriber's edit of the weekly bag are not built. The account name comes from the signup in this tab only.
- Routine Fit journey: places, hours, detours and farms are invented; the detour is a fixed number, not worked out from an address. Home shows the app's frame, but its address and the other four tabs lead nowhere. It ends at choosing the place: no products, payment or reminder. Two steps on its process map are assumed. Not tested with users. The links to the opportunity map only open from the hub or from the files.
- Affordability, Perceived Value, Credible Communication, Market Access and Distribution journeys: every price, fee, time, distance, date, event and order is invented, and none was tested with users. Affordability also rests on an assumption, because no insight is about budgets. Like Routine Fit, only the Home tab works, and each journey ends at the decision: no payment, no delivery.
- The farmer's Home and its tabs (Home, Harvest, Orders, My farm) are a proposal; neither Figma nor the full flow has a farmer side. What a farmer "keeps" counts the fee or the transport cost only, not the cost of growing.
- Process maps keep `role="group"` on the drawing so that the links in it reach a screen reader; the diagram self-check asks for `role="img"`.
- Find farm food (`find.html`), a draft not in Figma and not tested: distances, opening times and which farm sells where are invented. The map is a picture, its numbers cannot be tapped. Explore still lists every product, also from farms that do not sell at the chosen place, and Delivery type accepts a day when the place is closed. No farm profile, and no message for a person with no place nearby.
- Find fresh food (archived prototype, `archive/find-food/`): the sample uses five invented farms, two photos and fixed distances. The bottom bar only works for Explore and Favourite. Step 1 of the flow (downloading the app) is not drawn. Notify me does not ask for an email address.
- The two showcase pages draw their own phone bezel around each running screen (same tokens). Inside it a screen is under 640px wide, so the status bar and the screen's own frame do not show there. A classic scrollbar can show inside a frame on some systems.
- The hub embeds the showcase in a frame about 520px high, so each phone scrolls inside it; open the showcase in its own window for the full view.
- A prototype made with `tools/new-prototype.js` starts empty: the showcase says "No screens yet." until a screen is added to the manifest.
- On windows wider than 40em (640px) each screen is drawn inside a phone frame with a fake status bar (9:41, signal, battery). It is for looking at the prototype on a laptop; the status bar is not a component and is hidden on phones. The frame is 844px tall and the screen scrolls inside it. The frame is not in Figma, and its colour (`--grey-800`) has no dark mode version.
- Items, order number and QR code are sample data.
- "Today" is fixed at 18 July 2026.

## Not checked
- Keyboard pass done 19 Dec 2026 with real Tab presses at 390px on Check out, Delivery type and Payment: order is logical and every stop has a focus ring. Cart and Order placed have one or two controls and were checked only by script. Not checked: arrow keys inside radio groups, and Enter on Delivery type with a bad date.
- Screen reader use; One View compared side by side with Figma.
- Widths checked 19 Dec 2026 by measurement, not by eye on a real phone: 320, 360, 390 and 768 px, all five screens, with a very long delivery address. No sideways scroll (test in `flow.html`). The layout is one column of at most 390px, centred on wider windows; there is no tablet or desktop layout. Below 320px and landscape phones are not checked. A long address is cut with "…" inside its field.
- Not published.

## Undecided
- Every `[to confirm]` in `patterns/`.
