# Urban Farm Design System Implementation Plan

> **Status (verified 2026-12-19):** `check.js` exits 0 and `test.html` shows PASS. Tasks 1 to 5 are done. Task 6 steps 1, 4 and 5 (One View layers, keyboard pass, Figma and dark-mode comparison) moved to `2026-12-19-demo-ready-prototype.md`. Paths changed: `design-system/ui.js` is now `design-system/components/*.js`; `design-system/check.js` and `test.html` are now in `design-system/tests/`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the design system for the 11 screens in the Figma page "Urban Farm - Design": tokens, accessible components, templates, documentation and checks.

**Architecture:** The vendor bundle already draws the components, so nothing is redrawn. The work is a thin accessible wrapper per component in `design-system/ui.js`, a few missing tokens, one new template, and a One View page that documents and tests everything.

**Tech Stack:** Plain HTML, CSS, vendored React (no JSX, no build), Node 24 for the static check.

**Spec:** `AGENTS.md`, `assets/Urban Farm.fig`

## Gap analysis (measured 2026-12-08)

| Layer | Exists | Missing |
|---|---|---|
| Colour, spacing, radius, type, shadow, gradient tokens | `tokens.css`; Figma's Variable sets match in count (128, 61, 27, 222, 16) | Focus ring, min target, content width, thumbnail size, bar z-index, motion duration |
| Drawn components | `vendor/ds-bundle.js`, about 130 exports | Nothing a screen needs |
| Usable components (keyboard, screen reader) | 8: Heading, Keyvalue, Divider, Button, Radio, TextField, SubTopBar, MapView. The bundle has no `aria-` attribute | 16: Checkbox, ToggleButton, Search, Counting, Fab, ActionBottomBar, BottomNav, TopBar, Label, Alert, Metadata, Image, HorizontalItem, HorizontalCard, VerticalCard, CardSlider |
| Templates | `page`, `summary`, `form` | `browse` (home, product list, activities, account) |
| Patterns | order, delivery, payment | quantity and cart editing, browse and search, feedback (loading, empty, error), navigation |
| Documentation | `design-system.html` shows the used subset; `README.md` names tokens that do not exist (`--fs-14`, `--shadow-sm`) | Every component and state; foundations; corrected README |
| Checks | none | Token rule check, component behaviour test, keyboard, dark mode |

**Left out on purpose** (no screen uses them): Accordion, Avatar, Badge, Breadcrumb, Chip, DatePicker, Dialog, Editor, Menu, Pagination, Progress, Rating, Slider, Snackbar, Stepper, Switch, Table, Tabs, Textarea, Timeline, Tooltip, Upload, and the 340-icon set. Add one when a screen needs it, with the same wrapper shape. The status bar is device chrome, not a component.

## Global Constraints

- Colours, spacing, radius, type: only variables from `design-system/tokens.css`.
- Only components from `design-system/vendor/ds-bundle.js`, used through `design-system/ui.js`. `components.css` is layout only. Never edit `vendor/`.
- Every screen uses `templates/page.js`; no screen writes its own header.
- Money, delivery, date and payment come from `data/order.js`.
- WCAG 2.1 AA: one `h1`, visible labels, errors next to the field, targets 44px.
- The folder is not a git repository, so there are no commit steps.
- Serve with `python3 -m http.server 4341` from the project root.

## Review Focus

- A long product name at 390px should wrap, not push the price off screen (Task 4).
- Counting at its minimum should disable minus, never show 0 or a negative number (Task 2).
- A product image that fails to load should keep its box and its name (Task 4).
- Fixed bottom bars should not cover the last button or a focused field (Task 3).
- An empty search result should say so and offer a way back (Task 5).

---

### Task 1: Token check and missing tokens

**Files:**
- Create: `design-system/check.js`
- Modify: `design-system/tokens.css` (new section at the end), `design-system/components.css`, `design-system/README.md`

**Interfaces:**
- Produces: `--focus-ring-width: 3px`, `--focus-ring-color: var(--primary-darker)`, `--target-min: 44px`, `--content-width: 390px`, `--thumb-size: 56px`, `--z-bar: 10`, `--duration-short: 150ms`

- [x] **Step 1:** Write `check.js`. It reads `components.css`, `ui.js`, `design-system.html`, `templates/*.js` and `screens/*.html`, and prints `file:line` and exits 1 for: a hex or `rgb(` colour; a `px` value other than `0`, `1px`, `2px`; a `var(--x)` whose `--x` is not defined in `tokens.css`.
- [x] **Step 2:** Run `node design-system/check.js`. Expected: FAIL, listing at least `48px`, `56px`, `390px`, `44px` in `components.css`.
- [x] **Step 3:** Add the tokens above and replace the literals.
- [x] **Step 4:** Run it again. Expected: exit 0, no output.
- [x] **Step 5:** Rewrite the token names in `README.md` so each one exists in `tokens.css`.

### Task 2: Input components

**Files:**
- Create: `design-system/test.html`
- Modify: `design-system/ui.js`, `design-system/components.css`

**Interfaces:**
- Produces:
  - `Checkbox({ id, checked, onChange(bool), text, sub, disabled })`, native checkbox over `DS.Checkbox`
  - `Toggle({ pressed, onChange(bool), text })`, `<button aria-pressed>` over `DS.ToggleButton`
  - `SearchField({ id, label, value, onChange(string) })`, `input type=search` over `DS.Search`
  - `Stepper({ label, value, min = 1, max = 99, onChange(number) })`, two named buttons around `DS.Counting`
- Test helper in `test.html`: `check(name, element, assert(root))`, renders with `flushSync`, prints PASS or FAIL, sets `document.title` to `FAIL n` or `PASS`.

- [x] **Step 1:** Write tests: `Checkbox` click calls `onChange(true)`; `Toggle` has `aria-pressed="false"` and click gives `true`; `SearchField` input has `aria-label` equal to `label`; `Stepper` at `value: 1` has a disabled "Decrease {label}" button, "Increase {label}" calls `onChange(2)`, at `value: 99` increase is disabled. Every control's box is at least 44×44.
- [x] **Step 2:** Open http://localhost:4341/design-system/test.html. Expected: FAIL, `Checkbox is not defined`.
- [x] **Step 3:** Implement the four wrappers like the existing `Radio` and `Btn`.
- [x] **Step 4:** Reload. Expected: title `PASS`.

### Task 3: Actions and navigation

**Files:**
- Modify: `design-system/ui.js`, `design-system/components.css`, `design-system/test.html`, `templates/page.js`

**Interfaces:**
- Produces:
  - `FabBtn({ label, onClick, href })` over `DS.Fab`
  - `BuyBar({ text, onClick })` over `DS.ActionBottomBar`
  - `NavBar({ active: 1|2|3|4, hrefs: string[4], cartCount })` over `DS.BottomNav`, a `<nav>` with four links
  - `HomeBar({ address, href })` over `DS.TopBar`
  - `page({ title, back, home, tab, bar }, Screen)`: `home` replaces the sub top bar, `tab` adds `NavBar`, `bar` is a fixed element at the bottom

- [x] **Step 1:** Write tests: `NavBar({active: 2})` has 4 links and only the second has `aria-current="page"`; `FabBtn` is named by `label`; `BuyBar` click fires once; a page with `tab` has bottom padding on `main` at least the bar's height.
- [x] **Step 2:** Reload `test.html`. Expected: FAIL.
- [x] **Step 3:** Implement. Existing `page({ title, back })` calls must keep working.
- [x] **Step 4:** Reload. Expected: `PASS`. Walk Cart to Order placed once.

### Task 4: Content components

**Files:**
- Modify: `design-system/ui.js`, `design-system/components.css`, `design-system/test.html`

**Interfaces:**
- Produces:
  - `Tag({ text, color })` over `DS.Label`
  - `Notice({ severity: 'info'|'success'|'warning'|'error', text })` over `DS.Alert`, `close: false`, role `alert` for error and `status` otherwise
  - `Meta({ title, sub })` over `DS.Metadata`
  - `Photo({ src, alt, ratio = '1:1' })` over `DS.Image`
  - `ItemRow({ item, action })`, `ProductCard({ item, href })`, `EventCard({ title, details, price, tag, onJoin })` over `DS.HorizontalItem`, `DS.HorizontalCard`, `DS.VerticalCard`
  - `Slider({ heading, children })` over `DS.CardSlider`, a labelled scrollable list

- [x] **Step 1:** Check which of `HorizontalItem`, `HorizontalCard`, `CardSlider` accept our own text and images. `HorizontalCard` exposes only `property1`, `className`, `style`. If one cannot show real data, stop and ask: rebuilding it breaks the "only components from the bundle" rule.
- [x] **Step 2:** Write tests: each wrapper shows the text passed in and none of the library's sample text (such as "Lady Blue Carrot"); error `Notice` has role `alert`; a 60-character name does not make `scrollWidth` exceed 390; a `Photo` with a broken `src` keeps a non-zero height.
- [x] **Step 3:** Reload `test.html`. Expected: FAIL.
- [x] **Step 4:** Implement the wrappers.
- [x] **Step 5:** Reload. Expected: `PASS`.

### Task 5: Browse template and patterns

**Files:**
- Create: `templates/browse.js`, `patterns/cart-editing.md`, `patterns/browse-and-search.md`, `patterns/feedback.md`, `patterns/navigation.md`
- Modify: `templates/page.js` (load `browse`), `AGENTS.md` rule 3, `patterns/README.md`, `design-system/test.html`

**Interfaces:**
- Produces: `Browse({ heading, search, filters, empty, children })`: one `h1`, optional search and filters, then sections, or `empty` when there are no children.

- [x] **Step 1:** Write tests: `Browse` renders exactly one `h1`; with no children it shows the `empty` content.
- [x] **Step 2:** Reload `test.html`. Expected: FAIL.
- [x] **Step 3:** Implement `Browse`; add it to rule 3.
- [x] **Step 4:** Write the four patterns in the format of `delivery-choice.md` (When, Use, Because, Not for, States, Must hold, Unknown). Mark every undecided behaviour `[to confirm]`.
- [x] **Step 5:** Reload. Expected: `PASS`.

### Task 6: Documentation and verification

**Files:**
- Modify: `design-system/design-system.html`, `design-system/README.md`, `KNOWN-GAPS.md`

**Interfaces:**
- Consumes: every wrapper and template above.

- [ ] **Step 1:** Extend One View: foundations (colour, type, spacing, radius, shadow), every wrapper with its states, the four templates, and a Light/Dark toggle that sets `data-theme`.
- [x] **Step 2:** In `README.md`, list each component with its signature and one line on when to use it.
- [x] **Step 3:** Run `node design-system/check.js` and open `test.html`. Expected: exit 0 and `PASS`.
- [ ] **Step 4:** Tab through One View. Every control gets a visible focus ring and works with Enter or Space.
- [ ] **Step 5:** Compare One View with Figma, and check Dark mode. The bundle holds 83 hex colour literals, so record in `KNOWN-GAPS.md` each component that does not switch.
