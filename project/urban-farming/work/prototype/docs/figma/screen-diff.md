# Checkout screens compared with Figma (19 Dec 2026)

Figma: frames in the "Main template" section, read with `decode-fig.js` and the reference images in `lessons/09-ai-prototyping/assets/urban-farm/`. Prototype: the five screens at 390px on the local server.

**Layer** says where the fix belongs: token (wrong everywhere), component (wrong wherever it is used), template (wrong on every screen of that type), screen (wrong once). **Action**: *fix* (Task 3), *keep* (the prototype is right on purpose), *owner* (needs a decision), *gap* (record in `KNOWN-GAPS.md`, out of scope).

## Across the flow

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 1 | Main button colour | Button, Contained, **Primary** (green) | Library button with no colour, so it draws dark grey | component (`face` in `actions.js`) | fix: pass `color: 'primary'` |
| 2 | Primary green shade | Main green | Darker green (`--primary-main` → `--primary-dark`) | token | keep: Figma's green fails 4.5:1 for white text; change it in Figma |
| 3 | Form screens layout | No page title; sections on white, no cards | `h1` plus each section in a card on grey | template (`form.js`) | owner |
| 4 | Text fields | Trailing icon (calendar, clock, card) | No icon | component (`Field`) | gap |
| 5 | Status bar | Shown | Not drawn | none (device chrome) | keep |
| 6 | Tappable rows | Chevron on rows that open another screen | Whole card is a link, no chevron | component (link card) | fix |

## Your Cart

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 7 | Title | "Your Cart (2)" | "Your Cart" | screen | fix |
| 8 | Grouping | Two cards: "This week's harvest" (with Edit) and "Individual bag" | One card, flat list | screen and data | owner: the sample order has no bags |
| 9 | Quantity | Stepper on each item | "Qty: 1" text | screen | gap: cart editing is "Not built" |
| 10 | Weekly subscription | Checkbox with weekly price per bag | None | screen | gap: not in scope |
| 11 | Total | "Total" outside the cards, large, above the button | "Subtotal" inside the card | template (`summary.js`) | owner |

## Check Out

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 12 | Summary lines | One line per bag with a thumbnail | Subtotal and Total only | screen | owner (follows 8) |
| 13 | Delivery row | Chevron to change it | Card is a link, no cue | component | fix (same as 6) |
| 14 | Payment row | "See all", icon, "Pay by cash" | "Card", no cue | screen | fix the cue (6); cash goes in Task 4 |
| 15 | Button text | "Check out" | "Continue to payment" | screen | keep: the Figma label repeats the screen name; owner may choose |

## Delivery type

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 16 | Pick up location control | Checkboxes | Radios | component choice | keep: only one stall can be chosen |
| 17 | Stalls | Same stall three times | Three different stalls | data | keep: Figma sample is a placeholder |
| 18 | Fee shown | Not shown | "Free" and "€3,90 · Delivered to your door" | screen | keep: the fee decision needs it |
| 19 | Headings | "Delivery date & time"; subtitle "Nearly market stalls" | "Date and time"; "Nearby market stalls" | screen | fix the heading; keep the spelling fix |

## Payment method

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 20 | Options | "Pay by card (Visa, Master Card)", "Paypal", "Bank account (Bank name, bank name)" | "Card", "PayPal", "Bank account", "Cash at pick up" | screen | fix labels to Figma's wording (minus the placeholder bank text); cash removed in Task 4 |
| 21 | Field labels | "Account number", "Expired date (MM/YY)" | "Card number", "Expiry (MM/YY)" | screen | keep: clearer; owner may choose |
| 22 | Button | "Complete" | "Pay €25,00" | screen | owner |
| 23 | Title | Top bar "Payment method", no `h1` | `h1` "Payment" | template (see 3) | owner |

## Success (Order placed)

| # | Differs | Figma | Prototype | Layer | Action |
|---|---|---|---|---|---|
| 24 | Top bar | "Checkout" | "Order placed" | screen | keep: names the screen |
| 25 | Date format | "09:00 \| 20 July, 2026" | "20 July 2026, 09:00" | data (`when()`) | owner |
| 26 | Stall and address | Two rows: "Market stall", "Address" | One row | screen | fix |
| 27 | Items | Grouped by bag, name and weight | Item rows with qty and price | screen | owner (follows 8) |
| 28 | Button | "Return to my order" | "Back to cart" | screen | owner |
| 29 | Total | €80,00 while the cart says €100,00 | Total from the order | data | keep: Figma sample is inconsistent |

## Figma copy to fix in Figma (not in the prototype)

"Nearly market stalls" (Nearby), "You will be pay it when pick up the bag", "DD/MM/YYY", "Total weight: 3 kg" under the Payment method heading, and the Success total that does not match the cart.

## Summary for Task 3

- **Fixed 19 Dec:** 1 (button colour, `face` in `actions.js`), 6, 13 and 14 (new `LinkCard` with a chevron, used on Check Out), 7 (cart title count), 19 (heading), 20 (card label in `PAY`), 26 (stall and address on two rows). PayPal and Bank account keep their names; the Figma bank placeholder text is not copied.
- **Owner decisions:** 3 and 23 (form layout and titles), 8, 11, 12, 27 (bags and total position), 15, 22, 28 (button texts), 25 (date format).
- **Gaps:** 4, 9, 10.
