# Prototype Rules Folder Implementation Plan

> **Status (verified 2026-12-19):** all eight rule files exist, `AGENTS.md` indexes them and `check.js` exits 0. Task 3 step 3 (each old rule still present) is not re-checked. The check now lives in `design-system/tests/check.js`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the prototype's build rules in `rules/`, one file each, indexed by `AGENTS.md`, so an AI builds correctly.

**Architecture:** Eight short markdown files plus a short `AGENTS.md` that says which to read when. `design-system/check.js` fails if a rule file and the index drift apart.

**Tech Stack:** Markdown, Node 24.

**Spec:** `docs/superpowers/specs/2026-12-08-prototype-rules-design.md`

## Global Constraints

- Rules are written in English.
- Each rule file: one `# Title`, then exactly `## Do`, `## Don't`, `## Check`; at most 25 lines.
- No rule from the current `AGENTS.md` may be lost.
- State only what is true of the project today; undecided things are marked `[to confirm]`.
- Not a git repository, so there are no commit steps.

## Review Focus

- An AI that reads only `AGENTS.md` should still know the token, component and data rules.
- A task that fits two rows of the index (a new screen with a form) should lead to every needed file.
- `design-system.html` and `test.html` should not be treated as app screens that break the layout rule.
- A new screen that fits no template should make the AI stop and say so.
- A rule that contradicts a known gap (dark mode, library patch) should say what to do, not claim it works.

---

### Task 1: Index check

**Files:**
- Modify: `design-system/check.js`

- [x] **Step 1:** Add to `check.js`, reporting in the same `file: problem` form and exit 1:
  - each of `scope tokens components layout data-and-content states accessibility done` exists as `rules/<name>.md`
  - every `rules/*.md` is named in `AGENTS.md`
  - every rule file has `## Do`, `## Don't`, `## Check` and at most 25 lines
- [x] **Step 2:** Run `node design-system/check.js`. Expected: FAIL listing the eight missing files.

### Task 2: Rule files

**Files:**
- Create: `rules/` with the eight files below

**Interfaces:**
- Consumes: the file names and shape from Task 1.

- [x] **Step 1:** Write each file with these decisions.

| File | Do | Don't | Check |
|---|---|---|---|
| `scope.md` | Real flow: Cart → Check out → Delivery type → Payment → Order placed. Sample: items, order number, QR, today = 18 July 2026. Phone fidelity, from the Figma page "Urban Farm - Design". Research question `[to confirm]` | Build anything under "Not built" in `KNOWN-GAPS.md` unless asked | The screen is in the flow or the person asked for it |
| `tokens.md` | Colour, spacing, radius, type only from `design-system/tokens.css`; use `--space-*`, `--rounded-*`, `--text-*-size` in hand-written CSS | Hex, `rgb()`, px other than 0, 1, 2; new tokens without a comment saying why; remove the contrast-fix block | `node design-system/check.js` |
| `components.md` | Library components through `ui.js`; read `design-system.html` first; `components.css` is layout only | Draw your own component; edit `vendor/` by hand (only `patch-library.js`, rerun after every re-export) | `test.html` title is `PASS` |
| `layout.md` | `page()` plus `summary`, `form` or `browse`; 390px phone; `tab` on top-level screens, `back` on steps. Documentation and test pages are exempt | Write a header; load CSS or scripts yourself; force a fourth layout: say none fits and stop | Open the screen at 375px, no sideways scroll |
| `data-and-content.md` | Money, delivery, date, payment from `data/order.js`; prices with `euro()` (`€3,90`), dates with `when()` (`20 July 2026, 09:00`); English UI text; buttons start with a verb; test card `4242 4242 4242 4242` | Type a price or date in a screen; ask for or store real personal or payment data | Change a value in `order.js`: every screen follows |
| `states.md` | Read `patterns/` first and build every state: empty, loading, error, success; keep what was typed after an error | Invent behaviour for a `[to confirm]` without saying so | Each row of the pattern's state table was tried |
| `accessibility.md` | WCAG 2.1 AA: one `h1`, visible labels, errors next to the field, targets 44px, text contrast 4.5:1, visible focus | Colour as the only signal; remove focus outlines | Tab through the screen; Contrast page on `design-system.html` |
| `done.md` | Run `check.js`; open `test.html`; walk the flow; add anything unbuilt or unchecked to `KNOWN-GAPS.md`; say what was not checked | Report done with a failing check | Both checks pass |

### Task 3: AGENTS.md index

**Files:**
- Modify: `AGENTS.md`, `README.md` (add a `rules/` row to the Folders table)

- [x] **Step 1:** Replace `AGENTS.md` with:
  - "Always": three one-line rules (tokens, components through `ui.js`, values from `data/order.js`), plus "run `rules/done.md` before saying it is done".
  - "Read before you…" table: start any task → `scope.md`; style anything → `tokens.md`; add or change a control → `components.md`, `accessibility.md`; add a screen → `layout.md`, `components.md`, `states.md`, `data-and-content.md`, `accessibility.md`; write text or show a value → `data-and-content.md`; finish → `done.md`.
- [x] **Step 2:** Run `node design-system/check.js`. Expected: exit 0.
- [ ] **Step 3:** Read the six old rules (this plan's spec lists their topics) against the new files and confirm each is present: tokens, components, page and templates, patterns, order data, accessibility.
