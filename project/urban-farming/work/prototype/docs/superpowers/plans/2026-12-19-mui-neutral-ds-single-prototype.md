# MUI Design System, Neutral Labels and One Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Design System on real MUI v5 components driven by the owner's tokens, make every DS label generic, and replace the two prototypes with one `urban-farm` prototype that follows the 17-screen artifact from browsing to checkout.

**Architecture:** Vendor the MUI v5 UMD build next to React. A `theme.js` builds an MUI theme whose values are read from the CSS variables in `tokens.css`, so tokens stay the single source. The wrappers in `components/*.js` keep their neutral names and call MUI; `ds-bundle.js` is deleted. The prototype is rebuilt screen by screen against the artifact source.

**Tech Stack:** Plain HTML/CSS, vendored React 18 UMD, MUI v5 UMD (`@mui/material`, global `MaterialUI`), no build step. Tests are browser pages in `design-system/tests/` plus `node design-system/tests/check.js`.

**Spec:** the owner's messages of 2026-12-19 (this session), the artifact https://claude.ai/artifact/TpjYRApD4uKGmQa38tGgYX (decoded source: scratchpad `arch/asset2.txt`, the original archived at `work/prototype/archive/Urban Farm Prototype (tokens).html`), and the owner's answers: MUI real + theme from tokens; replace `ds-bundle.js` fully; MUI v5 UMD downloaded into vendor; all three kinds of labels made generic; one merged prototype; docs layout inspired by MUI `docs/src/components/productCore`.

All paths below are relative to `project/urban-farming/work/prototype/`.

## Global Constraints

- No build step, no JSX; React via `h = React.createElement`.
- Tokens come only from `design-system/tokens/tokens.css`; `check.js` still rejects raw colours and px other than 0/1/2, and unknown `var(--x)`.
- MUI is v5 UMD only (v6 and later have no UMD). Downloaded once from unpkg into `design-system/library/vendor/`; the pinned version is written in `design-system/README.md`.
- Dark theme must switch every background (`[data-theme="dark"]`).
- Every screen: `page()` plus one template; the first `h(Summary|Form|Browse` in a file matches the manifest.
- No real names or figures; only the invented data already in `data.js`. Test card values only: 4242 4242 4242 4242, 09/27, 123.
- Never read `_personal/` or `work/sources/_raw-private/`; never edit `toolkit/project-template/` or `toolkit/tools/build-report.py`.
- Commit or push only when the owner says "Lưu lại" or "Lưu và đăng lên" (the commit steps below are the commands to run then).
- Model routing: sonnet for coding, haiku for lookup, never opus or fable unprompted.

## Review Focus

1. Dark mode: MUI paper, input, menu and focus colours must follow `[data-theme="dark"]`, not stay light.
2. 320px and 768px: MUI inputs and buttons must not scroll sideways (existing width tests).
3. Focus ring: one ring only, label never clipped (the bug fixed today must not return with MUI TextField).
4. Wrapper API stability: screens call `Btn`, `Field`, `Stepper` etc.; renaming must update every screen, template and test, with none left calling an old name.
5. Prototype data: session state keys (`NS`) must not collide after merging find-food into the main prototype.

---

## File Structure

- `design-system/library/vendor/mui.js` (new, downloaded): MUI v5 UMD.
- `design-system/tokens/theme.js` (new): `buildTheme(): MuiTheme`, reads computed CSS variables.
- `design-system/components/{actions,inputs,navigation,content,base}.js`: rewritten on MUI, neutral names.
- `design-system/library/vendor/ds-bundle*.js`: deleted.
- `design-system/docs/design-system.html`, `design-system/patterns/*.md`: neutral labels, productCore-style overview.
- `design-system/tests/`: `mui.html` (new), `neutral.html` is not needed; the naming rule lives in `check.js`.
- `prototypes/urban-farm/` (new, from `prototypes/checkout/` renamed and extended); `prototypes/find-food/` moved to `archive/find-food/`.
- `showcase/manifest.js`, `tools/new-prototype.js`, `README.md`, `KNOWN-GAPS.md`: follow the changes.

---

### Task 1: Vendor MUI and build the token theme

**Files:**
- Create: `design-system/library/vendor/mui.js`, `design-system/tokens/theme.js`, `design-system/tests/mui.html`
- Modify: `templates/page.js` (script list, add `mui.js` and `theme.js` after react-dom), `design-system/README.md` (pinned version)

**Interfaces:**
- Produces: global `MaterialUI`; `buildTheme(): MaterialUI.Theme` (palette primary/secondary/error/background/text, `shape.borderRadius`, `typography.fontFamily`, `spacing` from `--space-*`); `UF.ThemeRoot({children})` wraps in `ThemeProvider` + `CssBaseline`-free (no global reset).

- [ ] **Step 1: Write `tests/mui.html`** (same harness as `test.html`). Test names and assertions: `mui loads` (`typeof MaterialUI.Button === 'function'`, React 18 compatible); `button uses token colour` (a contained `Button` inside `ThemeRoot` has computed `background-color` equal to computed `--primary-main`); `dark switches` (set `data-theme=dark`, rebuild theme, `Paper` background equals `--background-paper`); `no ds-bundle` (`window.UrbanFarmingDesignSystem_a4ec1f === undefined`, asserted in Task 3).
- [ ] **Step 2:** Run `mui.html` in the browser (iframe + poll `document.title`). Expected: FAIL, `MaterialUI` undefined.
- [ ] **Step 3:** `curl -L https://unpkg.com/@mui/material@5/umd/material-ui.production.min.js -o design-system/library/vendor/mui.js`; record the exact version from the file header in `README.md`. Ask the owner first only if the download fails.
- [ ] **Step 4:** Implement `buildTheme` in `theme.js`: read variables with `getComputedStyle(document.documentElement)`; rebuild on theme toggle (`MutationObserver` on `data-theme`). Add both scripts to `templates/page.js` and to `design-system.html`.
- [ ] **Step 5:** Run `mui.html` (the three tests above, excluding `no ds-bundle`) and `test.html`. Expected: PASS.
- [ ] **Step 6: Commit** `git add design-system templates && git commit -m "DS: thêm MUI v5 và theme đọc từ token"`.

### Task 2: Neutral names rule, then rename

**Files:**
- Modify: `design-system/tests/check.js`, all `design-system/components/*.js`, `templates/*.js`, `design-system/docs/design-system.html`, `design-system/patterns/*`, every `prototypes/*/screens/*.html`
- Move: `design-system/patterns/find-and-save-farm.md` and `bags-and-subscription.md` to `prototypes/urban-farm/patterns/`

**Interfaces:**
- Produces (rename map, applied everywhere): `ItemRow`→`ListItem`, `Items`→`ItemList`, `Totals`→`SumList` (`Summary` stays the template name). `BuyBar`→`ActionBar`, `ProductCard`→`MediaCard`, `FabBtn`→`FloatingBtn`, `HomeBar`→`TabBar`, `LinkCard`→`LinkCard` (unchanged), `Stepper`, `Field`, `Btn`, `Toggle`, `Radio`, `Checkbox`, `SearchField` unchanged. Props and demo text become neutral (`Label`, `Value`, `Title`, `Item name`).
- Consumes: nothing new.

- [ ] **Step 1: Add a failing rule to `check.js`:** scan `design-system/` (excluding `tokens/` and `README.md`) and `templates/` for the words `farm`, `bag`, `delivery`, `order`, `checkout`, `harvest`, `subscription`, `€` and the old names above; report each hit. Run `node design-system/tests/check.js`. Expected: FAIL, listing the hits (this is the work list).
- [ ] **Step 2:** Apply the rename map with one scripted replace across the listed files, then fix demo copy in `design-system.html` by hand. Keep `KEYWORDS` search entries in sync.
- [ ] **Step 3:** Run `check.js`, `test.html`, `docs.html`, `flow.html`, `checkout-journey.html`, `find-food.html`. Expected: all PASS (update test selectors that used old names in the same step).
- [ ] **Step 4: Commit** `git commit -am "DS: đặt tên và nhãn trung tính, thêm luật kiểm tên"`.

### Task 3: Rewrite wrappers on MUI, delete ds-bundle

**Files:**
- Modify: `design-system/components/{actions,inputs,navigation,content,base}.js`, `design-system/components/components.css`, `templates/page.js`, `design-system/docs/design-system.html`, `tools/new-prototype.js`
- Delete: `design-system/library/vendor/ds-bundle.js`, `ds-bundle.original.js`

**Interfaces:**
- Consumes: `buildTheme`, `UF.ThemeRoot` (Task 1); names from Task 2.
- Produces: same wrapper signatures as today (`Btn({text, variant, onClick, href, full})`, `Field({id,label,value,onChange,error,secret})`, `Stepper`, `Toggle`, `Radio`, `Checkbox`, `SearchField`, `Tabs`, `Chip`, `Alert`...), each calling `MaterialUI.*`; accessibility names and `aria-*` unchanged so existing tests keep working.

- [ ] **Step 1:** Extend `mui.html` with `no ds-bundle` (global absent) and one test per wrapper family: `Field label floats and is not clipped`, `Field shows a single focus ring` (computed outline on wrapper is `none`), `Btn contained/outlined/text render`, `Stepper aria-labels`, `Toggle aria-pressed`. Run it. Expected: FAIL.
- [ ] **Step 2:** Rewrite wrappers one file at a time (actions, then inputs, then navigation, then content); after each file run `mui.html` and `test.html`. `components.css` keeps only layout glue; delete rules that existed to tame ds-bundle (`.wrap *`, `.field .raw`).
- [ ] **Step 3:** Delete the two bundle files and every reference (`grep -rn ds-bundle` must return nothing); update the docs page "Code" and "Known issues" sections.
- [ ] **Step 4:** Run `check.js` and all browser tests, then take screenshots of the docs page and three screens in light and dark; read them. Expected: PASS and no light-only surface in dark.
- [ ] **Step 5: Commit** `git commit -am "DS: chuyển component sang MUI, bỏ ds-bundle"`.

### Task 4: Docs and showcase layout in the productCore style

**Files:**
- Modify: `design-system/docs/design-system.html` (overview), `showcase/showcase.js`, `showcase/showcase.css`, `design-system/tests/docs.html`

**Interfaces:**
- Produces: overview page sections `Hero` (title, lede, two buttons), `Principles` (3 cards: Tokens, Components, Templates), `Live example` (one running component with the code beside it), `Start here` (links). Showcase pages reuse `.cards`.

- [ ] **Step 1:** In `docs.html` add tests `overview has hero, three principle cards and a live example` and `every nav page still opens`. Run. Expected: FAIL on the first.
- [ ] **Step 2:** Implement the sections using DS wrappers only (no hand-styled buttons); reference the MUI repo path for inspiration only, copy no code.
- [ ] **Step 3:** Run `docs.html`, `showcase.html`; view overview and prototypes page at 1280 and 375 wide, light and dark. Expected: PASS and nothing clipped.
- [ ] **Step 4: Commit** `git commit -am "Docs: trang tổng quan theo kiểu productCore"`.

### Task 5: Fidelity test from the artifact

**Files:**
- Create: `design-system/tests/artifact-fidelity.html`, `design-system/tests/artifact-spec.json`

**Interfaces:**
- Produces: `artifact-spec.json`: `{ "<screen>": { "texts": [string], "actions": [string], "next": "<screen>" } }` for the 17 screens, extracted from `scratchpad/arch/asset2.txt` (visible strings, button labels, navigation targets). Missing source file: re-decode from the archived bundle with the same method.

- [ ] **Step 1:** Extract the spec (a one-off node script kept in `tools/`, output committed).
- [ ] **Step 2:** The test loads each prototype screen in an iframe and asserts every `texts` string appears, every `actions` label exists as a button or link, and the link target matches `next`. Run against the current prototype. Expected: FAIL, listing missing strings per screen. This list is Task 6's work list.
- [ ] **Step 3: Commit** `git commit -am "Test: đối chiếu từng màn với artifact"`.

### Task 6: One prototype `urban-farm`

**Files:**
- Move: `prototypes/checkout/` → `prototypes/urban-farm/`; `prototypes/find-food/` → `archive/find-food/`; `design-system/tests/{checkout-journey,find-food}.html` → one `journey.html`
- Modify: `showcase/manifest.js`, `prototypes/urban-farm/{data/data.js,flow.md,screens/*.html}`, `KNOWN-GAPS.md`, `README.md`, `tools/new-prototype.js` (default ids), `design-system/tests/{showcase,flow}.html`

**Interfaces:**
- Consumes: wrappers (Task 3), `artifact-spec.json` (Task 5).
- Produces: manifest entry `{ id: 'urban-farm', title: 'Urban Farm', start: 'onboarding.html', screens: [17 files in journey order] }`; `NS = 'urban-farm:'`; the browsing flow (`home`→`explore`→`details`/`product`→`bag`/`cart`→`checkout`→`delivery`→`payment`→`placed`) with the farm list and favourites from find-food merged into `explore`/`details` only where the artifact has them; the rest is dropped.

- [ ] **Step 1:** Rename the folder, `NS`, manifest, flow.md and tests; keep the suite green (rename only).
- [ ] **Step 2:** Run `artifact-fidelity.html`. Expected: FAIL with the missing strings.
- [ ] **Step 3:** Fix screens in journey order, in three batches (entry and browse: onboarding, signup, home, explore, details; choose and buy: product, bag, bag-detail, cart, checkout, delivery, payment, placed; after ordering: account, orders, order-detail, subscription), re-running the fidelity test, `check.js` and the width tests after each batch. Screenshot each batch against the artifact rendering (open the artifact URL in the browser pane) and fix visible differences in colour, spacing and layout.
- [ ] **Step 4:** Write `journey.html`: first launch to placed order to order found in the account, plus no sideways scroll at 320 and 768. Mutation check: break one price, expect FAIL, restore.
- [ ] **Step 5:** Update `flow.md` (17 steps, one prototype), `KNOWN-GAPS.md`, README, and the hub page text; rebuild the hub with `cd .. && python3 ../../toolkit/tools/build-report.py` from `project/urban-farming`.
- [ ] **Step 6: Commit** `git commit -am "Prototype: gộp thành một prototype urban-farm theo artifact"`.

### Task 7: Final verification

- [ ] **Step 1:** `node design-system/tests/check.js` and `node tools/new-prototype.test.js`, then every page in `design-system/tests/` (`test, mui, docs, showcase, flow, journey, artifact-fidelity`). Expected: all PASS, exit 0.
- [ ] **Step 2:** Stop any server started for the work; list the commits for the owner. Push only on "Lưu và đăng lên".

---

## Self-Review

- **Spec coverage:** MUI with token theme (T1, T3); generic labels in names, copy and patterns (T2); docs inspired by productCore (T4); one prototype following the artifact (T5, T6); dark mode and 320px (Review Focus, T3, T6).
- **Type consistency:** wrapper names come from Task 2's map and are used unchanged in Tasks 3 and 6; `NS`, `urban-farm` and manifest id match.
- **Risks:** the MUI UMD global name and React compatibility are confirmed by Task 1's first test before any rewrite, so a wrong assumption stops there; the rename map is partly illustrative, and Step 1 of Task 2 produces the real hit list.
