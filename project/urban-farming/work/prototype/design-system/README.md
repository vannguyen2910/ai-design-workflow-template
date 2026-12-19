# Design System

| Folder | Holds |
|---|---|
| `tokens/` | Colours, spacing, type, fonts |
| `components/` | Wrappers around the library, by type, and layout CSS |
| `library/` | The vendor bundle and its patch |
| `docs/` | The documentation page and the token audit |
| `tests/` | The token check and component tests |

Open `docs/design-system.html` to see everything. Run the checks before you finish:

```bash
node design-system/tests/check.js
```

and open http://localhost:4341/design-system/tests/test.html (components) and http://localhost:4341/design-system/tests/flow.html (the checkout rules). The tab title says `PASS`.

## Tokens (`tokens/tokens.css`)

| Kind | Hand-written CSS | Notes |
|---|---|---|
| Colour | `--primary-main`, `--text-primary`, `--background-paper`, `--error-main` | Semantic ones switch in dark mode |
| Spacing | `--space-1` (8px) to `--space-20` | `--spacing-*` are unitless, for the library |
| Radius | `--rounded-1` to `--rounded-50` | `--radius-*` are unitless |
| Type | `--text-h3-size`, `--text-body1-size`, `--font-family`, `--font-weight-bold` | Or `.text-*` classes |
| Shadow | `--shadow-card`, `--shadow-dropdown`, `--shadow-dialog` | |
| Prototype (not in Figma) | `--target-min`, `--focus-ring-width`, `--content-width`, `--thumb-size`, `--z-bar`, `--duration-short` | Section 10 |

## Components (`components/`)

| Component | Use for |
|---|---|
| `Card(...children)` | Grouping |
| `Head(title, sub)` | Section heading |
| `KV(label, value)`, `Line()` | Facts and totals |
| `Btn(text, { href, onClick })` | The main action |
| `FabBtn({ label, href, onClick })` | A floating add |
| `Radio({ name, value, checked, onChange, text, sub })` | One of several |
| `Checkbox({ id, checked, onChange, text, sub, disabled })` | On or off, and lists |
| `Toggle({ pressed, onChange, text })` | A filter |
| `Field({ id, label, value, onChange, error, secret })` | Text entry |
| `SearchField({ id, label, value, onChange })` | Search |
| `Stepper({ label, value, min, max, onChange })` | Quantity |
| `Tag({ text, color })` | A short status |
| `Notice({ severity, text })` | A message for the screen |
| `Meta({ title, sub })` | Name and detail |
| `Photo({ src, alt, ratio })` | A picture |
| `Items(order)`, `Totals(order)` | The order |
| `EventCard({ title, details, price, tag, onJoin })` | An activity |
| `HomeBar({ address, href })`, `NavBar` | Used through `page({ home, tab })` |
| `LinkCard(href, ...children)` | A card that opens another screen, with a chevron |
| `MapImg()` | The market map |
| `ItemRow({ item, detail, onQty })` | A cart line, with quantity when `onQty` is given |
| `ProductCard({ item, detail, description, href })` | A product that opens |
| `Shelf({ heading, children })` | A sideways row |
| `BuyBar({ text, extra, onClick })` | The buy action, through `page({ bar })` |

## Library patch

`ItemRow`, `ProductCard`, `Shelf` and `BuyBar` need `library/patch-library.js`, which turns the library's fixed sample content into optional props. After every re-export of `library/vendor/ds-bundle.js`, run:

```bash
node design-system/library/patch-library.js
```

It stops with an error, writing nothing, if the library changed shape. `library/vendor/ds-bundle.original.js` is the unpatched copy from 8 December 2026.

## Audit & Maintenance

See `docs/tokens-audit.md` for:
- Deviations from Figma design (e.g., spacing-1-75 correction)
- 18 unmapped off-scale values (with line numbers)
- Guidance for updating Figma and adding missing gradients

## Token Statistics

- **Total tokens:** 625
- **Colors:** 189
- **Spacing:** 27
- **Radius:** 16
- **Typography:** Font sizes, weights
- **Effects:** Shadows, gradients
- **Components:** 220+

---

**Extracted from:** Figma "Urban Farm" design system
**Last updated:** Sep 25, 2026
