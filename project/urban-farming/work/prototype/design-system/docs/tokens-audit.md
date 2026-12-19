# Urban Farm — token audit (2026-09-25)

Source: Figma file "Urban Farm", page "🛠 SETUPS". Values come from the file's local Variables and Styles through the Plugin API, not from screenshots.

## Files

- `urban-farm-tokens.css` — the full token set: 625 custom properties plus `.text-*` classes.
- `Urban Farm Prototype (tokens).html` — the prototype with this token file swapped in and `prototype-screens.jsx` rewritten to use tokens. The original `(standalone).html` is untouched.

## What was extracted

The Figma file has 128 core colours, 61 theme colours (Light and Dark modes), 27 spacing steps, 16 radius steps and 220 component sizings. It also has 34 Public Sans text styles, 23 effect styles and 12 gradients. The Barlow `_docs/*` text styles and the underline/line-through variants were left out on purpose.

The token names follow Figma: `primary/8%` becomes `--primary-8`, `spacing-1,5` becomes `--spacing-1-5`, and `button/[small]--px` becomes `--button-small-px`. Spacing, radius and sizing tokens stay unitless, because the component library uses them as `calc(var(--x) * 1px)`. For hand-written styles, use the px aliases instead: `--space-*`, `--rounded-*`, and `--text-{style}-size/-line/-weight`.

## Where the file differs from Figma

- `--spacing-1-75` is **14** here, but Figma has **12**, the same as `spacing-1,5`. Change the Figma variable to 14 so the two stay in sync.
- `--other-mask` is now `rgba(255,255,255,0)`, the exact Figma value. The old prototype used 0.0001.
- The old px shortcuts `--shadow-z12` and `--shadow-z20` used 0.12 and 0.2 opacity. The Figma effect styles use 0.16, so they now come from Figma.
- The section 9 "legacy" tokens aren't in the current Figma variables: `--gray-900`, `--slate-*`, `--white-1000`, `--icon-default-default`, `--spacing-sm/md/5xs`, `--tab-icon`, `--docs-block-radius`, and `--icon-button-small-p`. The component library still references them, so they were kept.

## Screens rewrite (prototype-screens.jsx)

About 620 literal values were replaced with tokens: 187 colours, 138 spacing values, 27 radii, 105 font sizes, 56 font weights, 104 font families and 5 shadows. Text and background colours use the semantic tokens (`--text-primary`, `--text-secondary`, `--background-neutral`, `--background-paper`), so the screens are ready for Dark mode.

**Verification:** all 16 screens render pixel-identical to the original. Changing a token such as `--text-primary` now changes every screen that uses it.

## Values with no matching token (left as they are, decide in Figma)

| Value | Where (line in prototype-screens.jsx) | Suggestion |
|---|---|---|
| `borderRadius: 100` ×4 | 237, 290, 1102, 1105 | Pill shape. Use `--rounded-50` (500) |
| `borderRadius: 2` | 1144 | Onboarding progress bar. No 2px radius token exists |
| `fontSize: 28` (lineHeight 36) | 1148 | Onboarding title. Not in the type ramp: between mobile-h3 (24) and mobile-h2 (32) |
| padding `18px` ×2 | 164, 398 | Off the 8px grid. Use 16 or 20 |
| `rgba(255,255,255, 0.4 / 0.6 / 0.7 / 0.85)` ×8 | 269–288, 1096–1105 | White alphas missing from the palette (it has 48/56/64/72/80) |
| `rgba(0,75,80, 0.1 / 0.55 / 0.94)` | 1137 | Onboarding gradient built on primary-darker. Add a gradient style in Figma |
| `rgba(22,28,36, 0.24 / 0.4)` | 180, 1296 | grey-900 alphas. The palette only has the backdrop at 0.8 |
| `lineHeight: "…px"` ×9 | 22, 23, 268, 287, 291, 487, 572, 1148, 1149 | Not tokenised. Apply the matching `.text-*` class, or `font: var(--text-h3)`, when you refactor |

Component `width`/`height` values were left alone. They are layout dimensions, not tokens.
