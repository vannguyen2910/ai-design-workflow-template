# Showcase Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One showcase page that shows students the One View, the templates, every screen, and any number of prototypes, where each prototype is built from the One View plus its own user flow.

**Architecture:** The One View, templates, patterns and rules stay shared at the prototype root. Each prototype becomes a folder `prototypes/<name>/` with its own `flow.md`, `data/data.js` and `screens/`. One file, `showcase/manifest.js`, lists templates and prototypes; the showcase page and `check.js` both read it, so the page cannot drift from the files.

**Tech Stack:** Plain HTML, CSS, vendored React (`h = React.createElement`, no JSX, no build), Node for `check.js` and the scaffold script. No new dependency.

**Spec:** this plan, section "Decisions". The owner's brief (chat, 2026-12-19): show One view, Template, Screens, and several prototypes built from the One View and a user flow. Earlier plan for the base: `2026-12-19-demo-ready-prototype.md`.

All paths below are relative to `project/urban-farming/work/prototype/` unless they start with `project/`.

## Decisions (owner answered)

| Question | Answer |
|---|---|
| Where does the showcase live | A new page `showcase/index.html`, built with the One View's own components. The report hub stays as it is and embeds the showcase on its Prototype page. |
| Several prototypes | One folder each, `prototypes/<name>/`. The current checkout moves to `prototypes/checkout/`. |
| Screens section | A library of running screens in phone frames, grouped by prototype, each tagged with its template. |
| User flow | Each prototype has its own `flow.md` (question, viewer, steps table), drawn from `work/user-flow.md`. |

Suggested second prototype (not built here): Flow 1 of `work/user-flow.md`, "Find fresh food near me". It is the first user of the `browse` template and `MapImg`, which no screen uses yet.

## Target structure

```
prototype/
  design-system/        shared: tokens, components, docs (One View), tests
  templates/            shared: page, summary, form, browse
  patterns/  rules/     shared
  assets/               shared images
  showcase/             NEW  index.html, showcase.js, showcase.css, manifest.js
  prototypes/           NEW
    checkout/           moved from screens/ and data/
      flow.md           NEW
      data/data.js      was data/order.js
      screens/*.html    was screens/*.html (+ screens/assets/map-plain.png)
      README.md         was screens/SCREENS.md
  tools/new-prototype.js  NEW  scaffold for the next prototype
  screens/cart.html     one-line redirect, keeps the public link alive
```

## Global Constraints

- Colours, spacing and radii only through `var(--token)`; no raw colour, and no `px` other than 0, 1 and 2 (enforced by `design-system/tests/check.js`).
- Plain HTML, CSS and vendored React; `h = React.createElement`; no JSX, no build step.
- UI text in English. No real people, companies or figures.
- Every app screen is `page({ title, back, home, tab, hrefs, bar }, Screen)` with one of `summary`, `form`, `browse`.
- After each task: `node design-system/tests/check.js` exits 0, `design-system/tests/test.html` title is PASS, `design-system/tests/flow.html` title is PASS.
- After CSS or JS changes in the browser, run `fetch(file, { cache: 'reload' })` and reload before judging a result.
- Commits happen only when the owner says "Lưu lại"; one-line Vietnamese message, trailer `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Stage only `project/urban-farming/` and the home `index.html`.
- Dev server: `python3 -m http.server 4341` in the prototype folder (`.claude/launch.json` config `urban-farm-proto`).

## Review Focus

1. **Old public link.** `…/prototype/screens/cart.html` was shared with students and returns 404 after the move. Expected: it redirects to the new path. Pinned in Task 1.
2. **Two prototypes in one tab share `sessionStorage`.** Order state from one must not appear in the other, and "Restart demo" must not wipe the other. Pinned in Task 2.
3. **A screen on disk but not in the manifest, or the reverse.** Expected: `check.js` fails with the file name. Pinned in Task 3.
4. **A prototype whose `flow.md` skips a screen it builds.** Expected: `check.js` fails; the prototype is meant to be built from the flow. Pinned in Task 3.
5. **Narrow or wide window.** Expected: no sideways scroll at 320 and 1280 on the showcase. Pinned in Task 4.
6. **A frame that fails to load** (typo in a path). Expected: the test fails; students must not see a browser 404 page inside a phone. Pinned in Task 4.

---

### Task 1: Move checkout into `prototypes/checkout/`

**Files:**
- Move: `screens/*.html`, `screens/assets/` → `prototypes/checkout/screens/`; `screens/SCREENS.md` → `prototypes/checkout/README.md`; `data/order.js` → `prototypes/checkout/data/data.js`
- Create: `screens/cart.html` (redirect only)
- Modify: `templates/page.js`, `templates/form.js:5`, `templates/summary.js:5`, `design-system/docs/design-system.html` (script tag, lines 144-146), `design-system/tests/check.js:6,29`, `design-system/tests/flow.html:22,50`, `README.md`, `index.md`, `docs/demo-script.md`, `AGENTS.md`, `rules/data-and-content.md`, `patterns/cart-editing.md`

**Interfaces:**
- Consumes: nothing.
- Produces: the convention every later task relies on. A screen at `prototypes/<name>/screens/x.html` loads `../../../templates/page.js`; `page.js` loads the prototype's data from `data-data` on its own script tag, default `../data/data.js` (resolved against the screen). `data-data=""` loads no data.

- [x] **Step 1: Write the failing test.** In `design-system/tests/flow.html`, change `open()` to `frame.src = '../../prototypes/checkout/screens/' + file + ...` (both places) and add test `old cart link redirects`: fetch `../../screens/cart.html`, assert the text contains `prototypes/checkout/screens/cart.html`.
- [x] **Step 2: Run it.** Open `http://localhost:4341/design-system/tests/flow.html`. Expected: FAIL (frames 404, redirect test fails).
- [x] **Step 3: Move with `git mv`** (keeps history). Fix every screen's `<script src>` to `../../../templates/page.js` and the QR image in `placed.html` to `../../../assets/images/qr.png`.
- [x] **Step 4: `page.js` loads data per screen.** Replace `'data/order'` in its file list with a separate write: `<script src="${DATA}">` where `DATA = document.currentScript.dataset.data ?? '../data/data.js'`, skipped when `DATA === ''`. Data must still load before `templates/*` (they call `euro`, `order`). `design-system.html` sets `data-data="../../prototypes/checkout/data/data.js"` on its `page.js` tag.
- [x] **Step 5: Redirect stub** `screens/cart.html`: `<meta http-equiv="refresh" content="0; url=../prototypes/checkout/screens/cart.html">` plus a link in the body.
- [x] **Step 6: Point `check.js` at the new place.** Replace `list('screens', '.html')` (lines 6 and 29) with `listScreens()` returning `prototypes/<name>/screens/*.html` for every folder in `prototypes/`. Update every doc reference listed under Files; `grep -rn "screens/\|data/order" --include=*.md --include=*.html --include=*.js . | grep -v "archive\|research\|docs/superpowers\|vendor\|prototypes/"` must return nothing.
- [x] **Step 7: Verify.** `node design-system/tests/check.js` exit 0; `test.html` PASS; `flow.html` PASS including `old cart link redirects`; walk Cart → Order placed once at 390px (card `4242 4242 4242 4242`, `09/27`, `123`), total €28,90.
- [x] **Step 8: Checkpoint** (owner says "Lưu lại").

### Task 2: Namespace session state per prototype

**Files:**
- Modify: `prototypes/checkout/data/data.js`, `prototypes/checkout/screens/payment.html:26`, `prototypes/checkout/screens/cart.html:11`, `design-system/tests/flow.html`, `rules/data-and-content.md`

**Interfaces:**
- Consumes: Task 1 layout.
- Produces: in every `data/data.js`: `const NS = '<name>'`; `load(k: string): any`; `put(k: string, v: any): void`; `reset(): void` (removes only keys starting `NS + ':'`). Stored keys are `checkout:order`, `checkout:placed`. `save()` keeps its meaning (`put('order', order)`).

- [x] **Step 1: Write the failing tests** in `flow.html`: (a) `restart keeps other prototype state`: seed `other:order` = `"keep"`, open `cart.html` with an empty cart, click "Restart demo", assert `sessionStorage.getItem('other:order') === '"keep"'` and `checkout:order` is gone; (b) update `open()` to seed `checkout:order` and `checkout:placed`.
- [x] **Step 2: Run `flow.html`.** Expected: FAIL on (a) (`sessionStorage.clear()` wipes everything) and on every test that seeds the old keys.
- [x] **Step 3: Implement** the signatures above in `data.js`; `payment.html` uses `put('placed', …)`; the Restart button calls `reset()` then reloads.
- [x] **Step 4: Run `flow.html`.** Expected: PASS (7 tests). `check.js` exit 0.
- [x] **Step 5: Add one line to `rules/data-and-content.md`:** each prototype's data file defines its own `NS` and never reads another's keys. Checkpoint.

### Task 3: The manifest and the drift check

**Files:**
- Create: `showcase/manifest.js`, `prototypes/checkout/flow.md`
- Modify: `design-system/tests/check.js`

**Interfaces:**
- Consumes: Task 1 layout.
- Produces (browser globals, also evaluated by `check.js`):
  ```js
  const TEMPLATES = [{ name: 'page'|'summary'|'form'|'browse', use: string }];            // file = templates/<name>.js
  const PROTOTYPES = [{ id: string, title: string, question: string, viewer: string,
    start: string,                                                                         // screen file, e.g. 'cart.html'
    screens: [{ file: string, title: string, template: 'summary'|'form'|'browse', does: string }] }];
  // line `// scaffold:prototypes` sits before the closing `]` of PROTOTYPES (used by Task 6)
  ```
  URL helpers (defined in `showcase.js`, Task 4): `screenUrl(p, s)` = `../prototypes/${p.id}/screens/${s.file}`; `flowUrl(p)` = `../prototypes/${p.id}/flow.md`.
- `flow.md` contract: headings `## Question`, `## Viewer`, `## Source` (names the Flow in `work/user-flow.md`), `## Steps` (table; first column is the screen file name, one row per screen).

- [x] **Step 1: Write the failing check.** In `check.js` add `manifestChecks()`, which evaluates `showcase/manifest.js` with `new Function(src + '; return { TEMPLATES, PROTOTYPES }')()` and fails with the file name when: a folder in `prototypes/` has no entry, or an entry has no folder; a screen file is missing from `screens` or listed but absent; a screen's `template` differs from the one it calls (`h(Summary`→summary, `h(Form`→form, `h(Browse`→browse); `TEMPLATES` and `templates/*.js` differ; `flow.md` is missing, lacks one of the four headings, or its Steps table omits a manifest screen.
- [x] **Step 2: Run `node design-system/tests/check.js`.** Expected: exit 1, "showcase/manifest.js not found".
- [x] **Step 3: Write `manifest.js`** with the four templates (`browse`: use text says it is not used by any screen yet) and one prototype entry, `checkout` (five screens from `prototypes/checkout/README.md`; question and viewer text copied from `rules/scope.md`). Write `prototypes/checkout/flow.md` from the Cart → Order placed path.
- [x] **Step 4: Run `check.js`.** Expected: exit 0. Then negative proof, then undo: rename `placed.html` temporarily; expected exit 1 naming `placed.html`.
- [x] **Step 5: Checkpoint.**

### Task 4: The showcase page, first three sections

**Files:**
- Create: `showcase/index.html`, `showcase/showcase.js`, `showcase/showcase.css`, `design-system/tests/showcase.html`
- Modify: `design-system/tests/check.js` (add `showcase/*.js` and `showcase/showcase.css` to the scanned files)

**Interfaces:**
- Consumes: `TEMPLATES`, `PROTOTYPES`, `screenUrl`, `flowUrl` (Task 3); `Card`, `Head`, `Btn` from the design system wrappers.
- Produces (in `showcase.js`, showcase-only, not added to `design-system/components/`):
  - `Device({ src: string, title: string, height?: number }) → element` — rounded bezel using `--bezel`, `--bezel-radius`, `--grey-800`; an iframe of 390 content width inside.
  - `Section({ id: string, title: string, lede: string }, ...children) → element`.
  - Section ids, in order: `one-view`, `templates`, `screens`, `prototypes`.
- `index.html` loads `../templates/page.js` with `data-data=""`; if a component throws without data, point it at the checkout data instead and note why in `KNOWN-GAPS.md`.

- [x] **Step 1: Write the failing test** `design-system/tests/showcase.html` (same PASS/FAIL title pattern as `flow.html`). It loads `../../showcase/index.html` in a frame and asserts:
  - `sections in order`: ids equal `['one-view','templates','screens','prototypes']`.
  - `every manifest screen has a frame`: the count of `.device iframe` inside `#screens` equals the sum of `screens.length`.
  - `no frame is broken`: `fetch(iframe.src)` returns `ok` for every iframe on the page.
  - `unused template says so`: the `browse` card text contains `not used by any screen yet`.
  - `no sideways scroll at 320 and 1280`: `scrollWidth <= innerWidth` at both widths.
- [x] **Step 2: Run it.** Expected: FAIL (page missing).
- [x] **Step 3: Build the sections.** `one-view`: a card with the three layers (tokens, components, templates), counts read from the page itself, and a button to `../design-system/docs/design-system.html`. `templates`: one card per template: name, `use`, the screens that use it (from the manifest), one `Device` of the first such screen. `screens`: a grid grouped by prototype, one `Device` per screen with its `title`, `template` tag and `does` line. `prototypes`: heading and lede only (filled in Task 5).
- [x] **Step 4: Run the test.** Expected: PASS. Run `check.js` (no raw colours or px in the new CSS).
- [x] **Step 5: Look at it** at 1280 and 390 wide; screenshot both. Checkpoint.

### Task 5: Prototypes section

**Files:**
- Modify: `showcase/showcase.js`, `showcase/showcase.css`, `design-system/tests/showcase.html`

**Interfaces:**
- Consumes: Task 4 `Device`, `Section`, URL helpers.
- Produces: `PrototypeCard(p: Prototype) → element` — title, question, viewer, a flow strip (the screens in manifest order as numbered `Device` thumbnails joined by arrows), one running `Device` starting at `p.start`, and three links: "Open full screen" (`screenUrl(p, start)`), "Read the flow" (`flowUrl(p)`), "Known gaps" (`../KNOWN-GAPS.md`).

- [x] **Step 1: Write the failing test** `each prototype has question, flow strip and a running frame`: for every manifest prototype, `#prototypes` contains its question text, `screens.length` strip items, one iframe whose `src` ends with `screens/${start}`.
- [x] **Step 2: Run it.** Expected: FAIL.
- [x] **Step 3: Implement `PrototypeCard`** and render one per `PROTOTYPES` entry.
- [x] **Step 4: Run `showcase.html`, `flow.html`, `test.html`, `check.js`.** Expected: all PASS / exit 0. Click through Cart → Check out inside the running frame.
- [x] **Step 5: Checkpoint.**

### Task 6: Scaffold for the next prototype

**Files:**
- Create: `tools/new-prototype.js`, `tools/new-prototype.test.js`

**Interfaces:**
- Consumes: the manifest marker `// scaffold:prototypes` and the `flow.md` contract (Task 3).
- Produces: `node tools/new-prototype.js <name> "<question>" [--root DIR]`. `<name>` matches `^[a-z][a-z0-9-]*$`. Creates `prototypes/<name>/{flow.md,README.md,data/data.js,screens/}` and inserts an entry into the manifest at the marker. Exit 1 and no write when the name is invalid or the folder exists. `data.js` starts with `const NS = '<name>'` and the `load/put/reset` helpers from Task 2. `flow.md` starts with the four required headings and points to the Screen plan prompt in `docs/demo-script.md`.

- [x] **Step 1: Write the failing test** `tools/new-prototype.test.js` (plain `assert`, runs in a temp copy via `--root`): creates the folder and four files; manifest gains one entry and still evaluates; second run with the same name exits 1 and leaves files untouched; `New Proto` and `1abc` exit 1.
- [x] **Step 2: Run `node tools/new-prototype.test.js`.** Expected: FAIL (script missing).
- [x] **Step 3: Implement the script.** Copy text from string templates inside the script; no template folder.
- [x] **Step 4: Run the test.** Expected: PASS. Then `check.js` on a scaffolded temp copy reports exactly the missing screens in `flow.md` (an empty prototype is a failing prototype until it has screens).
- [x] **Step 5: Checkpoint.**

### Task 7: Hub, docs and final proof

**Files:**
- Modify: `index.md` (`embed_url: "work/prototype/showcase/index.html"`; fix run line), `README.md` (structure table, new "Add a prototype" section), `AGENTS.md` (one rule: new prototype only through `tools/new-prototype.js`, never copy another prototype's screens; one row in "what to read"), `rules/scope.md` (scope lives in each `flow.md`; this file keeps the shared rules), `docs/demo-script.md` (start from the showcase, new paths), `KNOWN-GAPS.md`
- Regenerate: `project/urban-farming/index.html` via `cd project/urban-farming && python3 ../../toolkit/tools/build-report.py`

- [x] **Step 1: Update the files above.** `KNOWN-GAPS.md` records: showcase thumbnails show the bezel but not the status bar (the status bar needs a window wider than 640px); the hub frame is 520px high.
- [x] **Step 2: Rebuild the hub.** Expected output ends with `Written: …/project/urban-farming/index.html`.
- [x] **Step 3: Full proof.** `check.js` exit 0; `test.html`, `flow.html`, `showcase.html` PASS; `node tools/new-prototype.test.js` exit 0; open the hub, Work, Prototype page: the showcase is embedded and the checkout frame is clickable; `grep -rn "data/order\|sessionStorage.clear" --include=*.js --include=*.html --include=*.md . | grep -v "archive\|research\|docs/superpowers\|vendor"` returns nothing.
- [x] **Step 4: Checkpoint, then publish** only when the owner says "Lưu và đăng lên". After the push, GitHub Pages needs a few minutes; the old `screens/cart.html` link must redirect.

---

## Self-review

- **Spec coverage:** One View (Task 4), Templates (Task 4), Screens (Task 4), several prototypes (Tasks 1, 3, 5), built from One View and a flow (Task 3 check, Task 6 scaffold), structure suggestion (Target structure), hub (Task 7). The hub stays the report; the showcase is the new face. No gap found.
- **Types:** `TEMPLATES`, `PROTOTYPES`, `screenUrl`, `flowUrl`, `Device`, `Section`, `PrototypeCard`, `load/put/reset/NS` are named the same in every task that uses them.
- **Proportion:** seven tasks for one page, one move and one script; code appears only as signatures and test names.
- **Open risks:** `components/*.js` may need the data globals (`euro`, `order`) at load; Task 4 says what to do if so. The old shared link works only through the one redirect stub.
