# Urban Farm Checkout Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the checkout prototype (Your Cart → Check Out → Delivery type → Payment → Success) match Figma, pin its rules with tests, and prepare a demo that walks students through the Lesson 9 and Lesson 10 method on it.

**Architecture:** Most of the work already exists: the design system wrappers have tests in `design-system/tests/test.html`, and the five screens already add the delivery fee, check the card, block an empty cart and use one date. This plan verifies that state, compares the screens with Figma, fixes differences at the right layer, adds flow-level tests, and writes the demo script. Nothing is rebuilt from scratch.

**Tech Stack:** Plain HTML, CSS, vendored React (no JSX, no build), Node for `design-system/tests/check.js`, browser page `design-system/tests/test.html`.

**Spec:** `docs/superpowers/specs/2026-12-08-prototype-rules-design.md`; Figma file `assets/Urban Farm.fig` (page "Urban Farm - Design", section "Main template"); lesson materials `ai-design-workflow/lessons/09-ai-prototyping/` and `10-build-prototype/`.

## Figma to prototype map

| Figma frame | Prototype file | Template | Reference image (lesson 09 assets) |
|---|---|---|---|
| Your Cart | `screens/cart.html` | summary | `urban-farm/figma-cart.png` |
| Check Out | `screens/checkout.html` | summary | `urban-farm/figma-checkout.png` |
| Delivery type | `screens/delivery.html` | form | `urban-farm/figma-delivery.png` |
| Payment method | `screens/payment.html` | form | `urban-farm/figma-payment.png` |
| Success | `screens/placed.html` | summary | none: read from the decoded Figma file |

The other six frames (Main screen, Account, Subscription management, Activities, Product screen, Curated Details) stay out of scope and listed in `KNOWN-GAPS.md`.

## Decisions recorded (owner, 19 Dec 2026)

- Figma is the source of truth for tokens, components and frames.
- Scope: the checkout flow only.
- Delivery fee: always added, €3,90.
- Delivery date: the date picked on Delivery type, the same on every screen.
- Cash: not in the demo. Card, PayPal and bank stay; "Cash at pick up" is removed.
- Empty cart or €0 order: blocked; the buyer goes back to Your Cart.
- Dark mode: not in the demo; recorded in `KNOWN-GAPS.md`.
- Width: the layout is fixed at 390px (`rules/scope.md`). Lesson 10 asks for two widths; this demo records the second width as a known gap.

## Global Constraints

- Colour, spacing, radius and type only from `design-system/tokens/tokens.css`.
- Components only through `design-system/components/`; `library/vendor/` changes only via `patch-library.js`.
- Money, delivery, date and payment only from `data/order.js`; sample "today" is 18 July 2026.
- Sample data only; nothing under "Not built" in `KNOWN-GAPS.md` gets built.
- Rule files keep `## Do`, `## Don't`, `## Check`, at most 25 lines.
- `rules/done.md` before saying done: `check.js` exits 0, `test.html` title `PASS`, gaps written in `KNOWN-GAPS.md`.

## Review Focus

1. **Delivery fee.** Choose Delivery: Check Out and Success show €3,90 and a total that includes it.
2. **Empty card fields.** Complete Payment with a blank card number: an error under the field, focus moves to it, no order placed.
3. **Empty cart.** After Success, opening Check Out, Delivery type or Payment returns to Your Cart.
4. **One date.** The date picked on Delivery type shows on Check Out and Success.
5. **Keyboard at 390px.** Tab through the five screens: visible focus ring; Enter and Space work.

Lines 1 to 4 get tests in Task 4; line 5 is checked in Task 5.

---

### Task 1: Verify the current state

**Files:**
- Modify: `docs/superpowers/plans/2026-12-08-design-system.md`, `docs/superpowers/plans/2026-12-08-prototype-rules.md` (ticks and one status line)

- [x] **Step 1: Run the static check.** `cd work/prototype && node design-system/tests/check.js; echo $?`. Expected: `0`, no output.
- [x] **Step 2: Run the browser tests.** Start `python3 -m http.server 4341` in `work/prototype/`, open http://localhost:4341/design-system/tests/test.html. Expected: title `PASS`.
- [x] **Step 3: Tick the steps in both older plans** that Steps 1 and 2 prove. Add one line at the top of each: "Verified 2026-12-19; remaining work moved to 2026-12-19-demo-ready-prototype.md". Note the path changes: `design-system/ui.js` is now `design-system/components/*.js`, `design-system/check.js` is now `design-system/tests/check.js`.

### Task 2: Compare the five screens with Figma

**Files:**
- Create: `docs/figma/decode-fig.js` (reads `assets/Urban Farm.fig` and prints a frame's text and component names)
- Create: `docs/figma/screen-diff.md` (one table per screen: what differs, which layer owns it)

**Interfaces:**
- Produces: `node docs/figma/decode-fig.js "<frame name>"` prints the frame's text nodes and instance names, one per line. Needs `kiwi-schema` (install in a temp folder: `npm install kiwi-schema`, then run with `NODE_PATH`). The `.fig` is a zip; `canvas.fig` holds a raw-deflate schema chunk, then a zstd data chunk (Node 24 `zlib.zstdDecompressSync`).
- Produces: `docs/figma/screen-diff.md`, read by Task 3.

- [x] **Step 1: Write `decode-fig.js`** with the signature above. Check: `node docs/figma/decode-fig.js "Your Cart"` prints the cart's item names and button text.
- [x] **Step 2: Open each screen** at 390px next to its reference image (Success: next to the decoder output).
- [x] **Step 3: Write `screen-diff.md`.** For each difference: screen, what differs (text, spacing, colour, component, order), and the layer that owns it: token (wrong on every screen), component (wrong wherever it is used), template (wrong on every screen of that type) or screen (wrong once).

### Task 3: Fix the differences at the right layer

**Files:**
- Modify, by layer from `screen-diff.md`: `design-system/tokens/tokens.css`, `design-system/components/*.js`, `templates/summary.js`, `templates/form.js`, `screens/*.html`
- Test: `design-system/tests/check.js`, `design-system/tests/test.html`

- [x] **Step 1: Fix the widest layer first:** tokens, then components, then templates, then single screens. One layer per commit.
- [x] **Step 2: After each layer,** run `check.js` (exit 0) and reload `test.html` (`PASS`), then walk the flow once.
- [x] **Step 3: Anything not fixed** goes to `KNOWN-GAPS.md` with the reason.

### Task 4: Flow tests and the cash decision

**Files:**
- Create: `design-system/tests/flow.html` (opens the screens in an iframe on the same server and checks the rules)
- Modify: `data/order.js` (remove `cash` from `PAY`), `screens/delivery.html` (drop the cash fallback), `screens/payment.html` (drop the cash filter), `patterns/payment-and-place-order.md`

**Interfaces:**
- Consumes: `order`, `total()`, `fee()`, `when()` from `data/order.js` through `sessionStorage` key `order`.
- Produces: `flow.html`, whose tab title is `PASS` or `FAIL`, like `test.html`.

- [x] **Step 1: Write the failing tests** in `flow.html`:
  - `fee`: set `method: 'delivery'`, load `checkout.html`; the page shows `€3,90` and `€28,90` for the sample order (€25,00 + €3,90).
  - `card`: load `payment.html`, submit with an empty card number; the text `Enter a card number of 13 to 19 digits.` shows and `sessionStorage.placed` is unset.
  - `empty`: set `items: []`, load `checkout.html`; the frame ends on `cart.html`.
  - `date`: set `date: '2026-07-22'`; `checkout.html` and `placed.html` show `22 July 2026`.
  - `no cash`: load `payment.html` with `method: 'pickup'`; no option labelled `Cash at pick up`.
- [x] **Step 2: Run `flow.html`.** Expected: `FAIL` on `no cash` only (the other four rules are already in the code).
- [x] **Step 3: Remove cash** from `PAY` and the two screens; update the payment pattern.
- [x] **Step 4: Run `flow.html` and `test.html`.** Expected: both `PASS`; `check.js` exit 0.

### Task 5: One View and keyboard check

**Files:**
- Modify (only if a layer is missing): `design-system/docs/design-system.html`
- Modify: `KNOWN-GAPS.md`

- [x] **Step 1: Open One View** (http://localhost:4341/design-system/docs/design-system.html). Expected: three layers visible: tokens, components with their states, templates including the shell (`page`) with `summary` and `form`. Add whatever layer is missing.
- [x] **Step 2: Keyboard pass** on the five screens at 390px (Review Focus 5). Fix in `components.css` or record in `KNOWN-GAPS.md`.
- [x] **Step 3: Record** dark mode and the second width as gaps.

### Task 6: Demo script

**Files:**
- Create: `docs/demo-script.md`

The script follows the lessons' order and names the file to open at each step:

| Step | Lesson | Show | File |
|---|---|---|---|
| 1 | L9 §1 | Why screens drift without a system: the archived prototype | `archive/` |
| 2 | L9 §2–3 | One View: tokens, components, templates | `design-system/docs/design-system.html` |
| 3 | L9 §4 | Rules for the AI: index and one rule file | `AGENTS.md`, `rules/tokens.md` |
| 4 | L10 §1.1 | Screen plan prompt, then build one screen and stop | the two prompts from the lesson |
| 5 | L10 §1.1 | Review: compare with Figma, fix at the right layer; change one token and show all five screens change | `tokens.css`, `screen-diff.md` |
| 6 | L10 §1.1 | Checks: `check.js`, `test.html`, `flow.html` | `design-system/tests/` |
| 7 | L10 §2 | Share: link, rules file, list of what is not done | `KNOWN-GAPS.md` |

- [x] **Step 1: Write `demo-script.md`** with the table above, one line of what to say per step, and the exact token to change in step 5 (pick one used on all five screens, for example `--primary-main`).
- [x] **Step 2: Dry run** the script once from a fresh browser tab. Expected: every file opens and step 5 visibly changes all five screens; revert the token after.

### Task 7: Final check and save

**Files:**
- Modify: `KNOWN-GAPS.md`, `index.md` (`status` and `supports` if known)

- [x] **Step 1: Run** `check.js` (exit 0), `test.html` (`PASS`), `flow.html` (`PASS`).
- [x] **Step 2: Walk the flow** once at 390px from Your Cart to Success, with Delivery and a valid card.
- [x] **Step 3: Rebuild the project report**: `cd project/urban-farming && python3 ../../toolkit/tools/build-report.py`.
- [ ] **Step 4: Save** with the owner's "Lưu lại" steps in the project `AGENTS.md`. Publishing to GitHub ("Lưu và đăng lên") only when the owner says so.
- [x] **Step 5: Report** the three check results, the flow walked, and what stays in `KNOWN-GAPS.md`.

### Addendum 19 Dec 2026: two widths

- [x] Measured the five screens at 320, 360, 390 and 768 px with a long address. Found: Delivery and Payment scrolled sideways at 320 px because an empty icon box in the library text field sat outside the field. Fixed in `components.css` (`.field`). Test: `flow.html`, "no sideways scroll at 320 and 768" (fails without the fix).
