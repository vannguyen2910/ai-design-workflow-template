# Opportunity Journeys Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Under the end-to-end flow on `prototypes.html`, show a visible chain for each of the six opportunities: opportunity, then an end-to-end process map, then a small clickable prototype.

**Architecture:** The existing `urban-farm` prototype stays as it is: the full flow used to open a demo. Each opportunity becomes its own prototype folder in `opportunity-journeys/<id>/`, holding its process map, its own data and session state, and screens built from the same templates and components. `showcase/manifest.js` lists both kinds, and `prototypes.html` draws them as two sections.

**Tech Stack:** Plain HTML and JavaScript, React and MUI from `design-system/library/vendor/`, no build step. Tests are HTML pages whose tab title becomes `PASS`, plus `check.js` on Node.

**Spec:** The owner's requests of 2 January 2027 (one prototype journey per opportunity, under the end-to-end flow; each linked to its opportunity and to its own end-to-end process map) and `project/urban-farming/work/opportunity-map/opportunity-map.html`, which holds the six opportunities and their candidate solutions.

All paths below are relative to `project/urban-farming/work/prototype/` unless they start with `project/`.

## The six journeys

| Id | Who | Question it answers | Solutions it tries (from the map) | Research behind it |
|---|---|---|---|---|
| `routine-fit` | Consumer | Can a person choose a pick up place and time that is already on their usual route? | Nearby pickup points on a map; pop-up pickup at supermarkets, transit hubs, offices; listings by location and pick-up time | I1, I2, I3 |
| `affordability` | Consumer | Can a person fill a basket of local food without going over their weekly budget? | Budget shopping list builder; seasonal calendar; low-commitment trial box | I7, weak: no insight is about budget itself |
| `perceived-value` | Consumer | After looking at one product, can a person say what the higher price pays for? | Food miles per product; tasting events | I5, I6, I7 |
| `credible-communication` | Urban farmer | Can a farmer publish a profile with a harvest date, and see it as a buyer does? | Farm profiles with harvest dates and origin story; "How it's grown" | I4, I6 |
| `market-access` | Urban farmer | Can a farmer offer this week's harvest in one more place without running a webshop? | Marketplace app; pop-up store at busy places; seasonal availability listings | I8 |
| `distribution` | Urban farmer | Can a farmer hand over all orders in one stop and see the cost before agreeing? | Click and collect; aggregated routes across neighbouring farms | I9 |

## The chain

Opportunity → process map → prototype. Every page shows where it came from and what comes next:

| On this page | Shows | Links to |
|---|---|---|
| Opportunity map | the six opportunities | each opportunity box opens its process map |
| Process map of an opportunity | the whole journey, steps in the app and outside it | the opportunity; every step that is built opens its prototype screen |
| `prototypes.html` | the running prototype | a row "Opportunity → Process map → Prototype" above each phone |
| Hub, Process map page | a table with one row per opportunity | all three |

## What each process map contains

Decided by the owner on 2 January 2027:

- **Whole journey:** from the first need to coming back, including steps outside the app.
- **Decisions and errors:** every branch labelled YES or NO; the alternative branch is dashed and ends somewhere.
- **Prototype screens:** a built step has a solid green border and the label "In the prototype", and opens its screen in a new tab. Other steps have a grey border.
- **Systems and touchpoints:** lanes for the app and the physical places, not only for people.
- Not included: research pain points (offered, not chosen).

Build `routine-fit` first: it is the highlighted opportunity. **Stop after Task 2 and show the owner before building the other five.**

## Global Constraints

- "Colour, spacing, radius and type: only variables from `design-system/tokens/tokens.css`."
- "Only library components, used through `design-system/components/`."
- "A new prototype starts with `node tools/new-prototype.js <name> "<question>"`; never copy another prototype's screens."
- Every screen calls `page()` and uses `Summary`, `Form` or `Browse`. Interface text is in English; buttons start with a verb.
- Design for 390px wide, no sideways scroll at 320px. Tap targets at least 44px. One `h1` per screen.
- "Today" is Saturday 18 July 2026. Prices use `euro()`.
- All farms, places, prices, distances and events are invented sample data. Never use the name of an interviewed person or farm. No health or CO2 claims: the project has no evidence for them.
- Opportunity statements are copied word for word from the opportunity map.
- Process maps follow `skills/build-process-map/SKILL.md` at the workspace root: one self-contained HTML file with inline SVG, at most 5 lanes and 24 steps, 2 to 4 stage bands, right-angle lines only, one highlighted key moment. Use the colours of the existing `project/urban-farming/work/process-map/process-map.html`.
- Steps come from `docs/user-flow.md` and the tables in this plan. A step found in neither is marked "assumed" on the map.
- The process map lives in the journey's folder, so its links work on both local servers. Links out to the opportunity map only work from the hub (port 4342) or from the files; open demos from the hub.
- Do not commit or push. The owner says when (`project/urban-farming/AGENTS.md`, Save and publish). Each task ends with a check instead.
- Do not touch `project/travel-app/` or `work/sources/`.

## Review Focus

1. **A middle screen is opened directly or reloaded with nothing chosen yet** (a presenter jumps to it): go to the journey's first screen, never a blank or broken page. Opened from a process map (`?demo`), it shows the screen with sample choices instead. Pinned in Tasks 2 to 7.
2. **Back after filling a form:** what the person entered is still there. Pinned in Tasks 2, 3 and 5.
3. **Budget typed as `12,50`, `0`, `abc` or left empty:** comma decimals work; the rest show an error and keep the text. Pinned in Task 3.
4. **Two journeys opened in one tab, one after the other:** neither sees the other's state. Pinned in Task 3, the first task with two journeys.
5. **Filters or choices that leave nothing to show:** say so and offer a way back. Pinned in Tasks 2 and 4.

---

### Task 1: Two sections on prototypes.html

**Files:**
- Create: `design-system/tests/opportunities.html`
- Modify: `showcase/manifest.js`, `showcase/showcase.js`, `tools/new-prototype.js`, `design-system/tests/check.js`
- Test: `tools/new-prototype.test.js`, `design-system/tests/showcase.html`

**Interfaces:**
- Produces, in `manifest.js`:
  - optional entry fields `who: 'Consumer' | 'Urban farmer'`, `opportunity: string` (the statement), `name: string` (the short name, e.g. `'Routine Fit'`), `solutions: string[]`
  - `map: string` on the `urban-farm` entry only, `'../../process-map/process-map.html'`
  - `const dirOf = p => (p.opportunity ? 'opportunity-journeys' : 'e2e-high-level-flow') + '/' + p.id`. Every path to a prototype goes through it.
- Produces: `node tools/new-prototype.js <name> "<question>" --opportunity "<statement>" --who "<who>"`, which creates `opportunity-journeys/<name>/`. Without the flags it behaves as today.
- Produces, in `opportunities.html`: `test(name, fn)`, `ok(cond, msg)`, `until(fn, what)`, `open(id, file, seed = {})` returning the frame's document (clears `sessionStorage`, stores each seed key as `<id>:<key>`), `S(id, key)`, `btn(doc, label)`, `type(doc, input, value)`, `path()`, and `checkMap(id)` (below). Same behaviour as the helpers in `journey.html`.

- [ ] **Step 1: Write the failing scaffold test** in `tools/new-prototype.test.js`

```js
r = run('fit', 'Does it fit?', '--opportunity', 'Consumers need X.', '--who', 'Consumer');
assert.strictEqual(r.status, 0, r.stderr);
assert(exists('opportunity-journeys/fit/flow.md') && !exists('e2e-high-level-flow/fit'), 'wrong folder');
// re-read the manifest from the temporary root:
assert.deepStrictEqual([fit.opportunity, fit.who], ['Consumers need X.', 'Consumer']);
assert.strictEqual(run('fit2', 'q', '--opportunity', 'X').status, 1, '--opportunity without --who must fail');
```

- [ ] **Step 2: Write the failing page test** in `design-system/tests/showcase.html`

```js
// replaces the old 'prototypes page has only prototypes' id check
ok(ids.join() === 'prototypes,opportunities', ids.join());
// new test: 'each opportunity journey sits under the end-to-end flow with its statement'
ok(p.querySelectorAll('#prototypes [data-prototype]').length === PROTOTYPES.filter(q => !q.opportunity).length, 'end-to-end cards');
for (const q of PROTOTYPES.filter(q => q.opportunity)) ok(p.querySelector(`#opportunities [data-prototype="${q.id}"]`).textContent.includes(q.opportunity), q.id);
```

Change the card lookup in 'each prototype shows question, source and a running frame' from `#prototypes [data-prototype=…]` to `[data-prototype=…]`.

Also add, in `showcase.html`:

```js
// 'each card shows the chain'
const chain = card.querySelector('nav[aria-label="Where this comes from"]');
ok([...chain.querySelectorAll('a')].map(a => a.textContent).join() === 'Opportunity,Process map', q.id);   // journeys
ok(chain.querySelector('[aria-current]').textContent === 'Prototype', q.id);
// the urban-farm card has one link only: 'Process map'
```

And `checkMap(id)` in `opportunities.html`, called by every journey task:

```js
// loads opportunity-journeys/<id>/process-map.html
// 1. every screen in the manifest entry is linked from at least one step, as screens/<file>?demo
// 2. every such link opens that screen: path() is the same file, not the first screen
// 3. the map has YES and NO labels, and a link whose text is 'Opportunity'
```

- [ ] **Step 3: Run both, see them fail.** `node tools/new-prototype.test.js` fails on the folder; `http://localhost:4341/design-system/tests/showcase.html` shows `FAIL`.

- [ ] **Step 4: Implement.**
  - `showcase.js`: `screenUrl` and `flowUrl` use `dirOf`. Section `prototypes` keeps the title "E2E high level flow" with the lede "The full flow, from first opening the app to finding the order again. Start a demo here." Section `opportunities` has the title "Opportunity journeys", the lede "One small prototype for each opportunity. Each tries a few solutions and answers one question.", and an `h2` per `who`. With no journeys it says "No journeys yet.". Add it to the side navigation.
  - A journey card shows, in order: the chain row (Opportunity → Process map → Prototype, links open in a new tab), `name` as heading, the statement, Question, "Solutions tried" as a list, Built from, the phone, the links.
  - `check.js`: scan both folders for screens; a journey with screens needs a `process-map.html`; a journey needs `who`, `name` and at least one solution. If `../opportunity-map/opportunity-map.html` exists, each `opportunity` must appear in it after tags are stripped and whitespace is collapsed.

- [ ] **Step 5: Run everything in `rules/done.md`.** Expected: `check.js` silent, `PASS new-prototype`, every test page `PASS`, `opportunities.html` `PASS` with no tests yet.

---

### Task 2: Routine Fit journey

**Files:**
- Create: `opportunity-journeys/routine-fit/` with the scaffold command: `process-map.html`, `flow.md`, `README.md`, `data/data.js`, `screens/{routine,places,place,done}.html`, `screens/assets/map-plain.png` (copy of the existing one; `MapImg` loads it from there)
- Modify: `showcase/manifest.js`
- Test: `design-system/tests/opportunities.html`

**Interfaces:**
- Consumes: the scaffold, `dirOf` and the test helpers from Task 1; `MapImg({ pins: [[left, top, number]] })`.
- Produces: the shape the other journeys follow. State lives in `order` (the scaffold's object, saved with `save()`), and `needs(key, file)` in `data.js` calls `location.replace(file)` when `order[key]` is empty. Each `data.js` also has `DEMO`, a complete sample `order`; a URL with `?demo` stores it before the screen draws, replacing what was there.

**Process map** (lanes: Consumer, App, Pick up place, Farmer)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Plan | Consumer | Plans the usual week of work and shopping | |
| Plan | Consumer | Says where and when they already go | `routine.html` |
| Choose | App | Looks for places on that route | |
| Choose | App | Decision: does a place fit? NO (dashed): back to "Says where and when they already go" | |
| Choose | Consumer | YES: compares the places on the way | `places.html` |
| Choose | Consumer | Checks opening hours and farms, chooses the place (key moment) | `place.html` |
| Choose | App | Confirms place, date and time | `done.html` |
| Collect | Farmer | Picks and packs the order | |
| Collect | Farmer | Brings it to the place | |
| Collect | App | Sends a reminder | |
| Collect | Consumer | Passes by on the usual trip | |
| Collect | Pick up place | Decision: collected before closing? NO (dashed): keeps it until the next opening (assumed) | |
| Collect | Pick up place | YES: hands it over | |
| Come back | Consumer | Cooks and eats | |
| Come back | App | Offers the same place next week (assumed) | |

**Screens**

| File | Template | Heading | What happens |
|---|---|---|---|
| `routine.html` | form | Where do you already go? | Checkboxes for stops: Supermarket, Train station, Office, Home. Radios for time: Before work, After work, Weekend. Button "Show places on my way" |
| `places.html` | browse | Places on your way | Map and cards for matching places: name, stop, opening hours, "No detour" or "+4 min". Toggle "No detour" |
| `place.html` | summary | the place's name | Hours, farms selling there, next opening date. Button "Pick up here" |
| `done.html` | summary | It fits your week | Place, date and time, and the sentence "You are already there on Tuesday." with the real weekday. Button "Change my routine" |

**Data:** `PLACES`, each `{ id, name, stop, days, from, to, detour, farms, pin }`, with exactly these to start:

| Name | Stop | Days | Hours | Detour (min) |
|---|---|---|---|---|
| Supermarket forecourt stand | Supermarket | Tue, Fri | 16:00 to 20:00 | 0 |
| Station pop-up | Train station | Mon, Wed | 07:00 to 09:30 | 0 |
| Station evening stand | Train station | Thu | 16:30 to 19:30 | 4 |
| Office courtyard | Office | Wed | 12:00 to 18:30 | 0 |
| Neighbourhood market | Home | Sat | 09:00 to 14:00 | 6 |

`matches(place, { stops, time })`: the stop is ticked, and before work means it opens before 09:00, after work means it closes at 18:00 or later, weekend means it is open on Saturday or Sunday.

- [ ] **Step 1: Write the failing tests**

```js
// 'routine: needs a stop and a time'          submit empty: 'Choose at least one place you already go to.' and 'Choose a time that suits you.'; path() stays routine.html
// 'routine: supermarket after work gives one place with no detour'   1 card, 'Supermarket forecourt stand', 'No detour'
// 'routine: nothing fits'                     Office + Weekend: 'No place fits that routine yet.' and a link 'Change my routine' to routine.html
// 'routine: back keeps the answers'           reopen routine.html with the saved order: Supermarket and After work are still checked
// 'routine: a middle screen with no routine goes to the start'   places, place and done all end on routine.html
// 'routine: pick up is saved and confirmed'   done.html contains '21 July 2026' and 'You are already there on Tuesday.'
// 'routine: no sideways scroll at 320'        all four screens
// 'routine: process map'                      checkMap('routine-fit')
```

- [ ] **Step 2: Run `opportunities.html`, see it fail.**
- [ ] **Step 3: Scaffold, then write `flow.md`** (Question, Viewer, Source, Steps with what can go wrong) **before any screen.** Source names the opportunity and the research in the table above. Viewer: "Stakeholders and course students, after they have seen the full flow."
- [ ] **Step 4: Draw `process-map.html`** from the table above, then run `python3 skills/diagram-design/scripts/self_check.py <file>` from the workspace root and look at it in the browser: no line crosses a box.
- [ ] **Step 5: Build the four screens and the manifest entry** (`start: 'routine.html'`).
- [ ] **Step 6: Link the Routine Fit box** in `project/urban-farming/work/opportunity-map/opportunity-map.html` to the process map, and give it `id="routine-fit"` so the map and the card can link back to it.
- [ ] **Step 7: Run `rules/done.md` checks and walk the journey in the browser at 390px.** Expected: all `PASS`.
- [ ] **Step 8: Stop. Show the owner the whole chain from the hub: opportunity, process map, prototype, and wait for a go-ahead.**

---

### Task 3: Affordability journey

**Files:** as Task 2, in `opportunity-journeys/affordability/`, screens `budget`, `list`, `summary`. No map image.

**Interfaces:** Consumes the Task 1 helpers and the `needs()` shape from Task 2. Produces `parseEuro(text): number | null` in its `data.js` (accepts `12`, `12,50`, `12.50`; null for anything else or for 0).

**Process map** (lanes: Consumer, App, Farmer)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Plan | Consumer | Sets what the week may cost | `budget.html` |
| Choose | Farmer | Lists what is in season and its price | |
| Choose | Consumer | Adds items and watches what is left | `list.html` |
| Choose | App | Decision: within budget? NO (dashed): shows how much to take out, back to the list | |
| Choose | Consumer | YES: checks the week's total (key moment) | `summary.html` |
| Choose | Consumer | Decision: ready for the full list? NO (dashed): takes the small trial box | `summary.html` |
| Collect | Farmer | Packs the order | |
| Collect | Consumer | Collects it and cooks | |
| Come back | App | Starts next week from the same budget (assumed) | |

| File | Template | Heading | What happens |
|---|---|---|---|
| `budget.html` | form | What can you spend this week? | Field "Weekly budget for vegetables (€)". Button "Build my list" |
| `list.html` | browse | In season this week | Items with price and `Stepper` (min 0). A line that stays visible: "€8,50 left of €20,00". Over budget: an error `Notice` "€2,00 over your budget. Take something out." and the button is disabled. Button "Use this list" |
| `summary.html` | summary | Your week for €11,50 | Items, total, what is left. `LinkCard` "Not sure yet? Try a small box once for €9,00, no subscription." that shows "Added. You pay once." |

**Data:** in season in July: Potatoes 1 kg €2,50; Carrots 1 kg €2,00; Courgettes 500 g €2,20; Lettuce €1,80; Green beans 500 g €3,50; Tomatoes 500 g €3,80. Trial box €9,00.

- [ ] **Step 1: Write the failing tests**

```js
// 'budget: reads 12,50 and 12.50'             both store 12.5
// 'budget: rejects empty, 0 and abc'          'Enter an amount like 20 or 12,50.'; the typed text stays; focus on the field
// 'list: adding counts down, going over blocks'   budget 5: two Potatoes leave '€0,00 left', one Lettuce more shows '€1,80 over your budget', button disabled
// 'list: an empty list cannot be used'        button disabled at 0 items
// 'budget: back keeps the amount'
// 'affordability: a middle screen with no budget goes to budget.html'
// 'journeys do not share state'               finish routine-fit, then open affordability without clearing: budget field is empty and S('routine-fit', 'order') is unchanged
// 'affordability: no sideways scroll at 320'
// 'process map'                            checkMap('affordability')
```

- [ ] **Step 2: See them fail. Step 3: `flow.md`, then `process-map.html` (with `self_check.py`), then screens, manifest entry and the link from the opportunity map. Step 4: run `rules/done.md` checks, all `PASS`.** In `flow.md` say that no research insight is about budget, so this journey rests on an assumption.

---

### Task 4: Perceived Value journey

**Files:** as Task 2, in `opportunity-journeys/perceived-value/`, screens `products`, `product`, `taste`. No map image.

**Process map** (lanes: Consumer, App, Farmer, Tasting event)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Notice | Consumer | Sees a price higher than at the supermarket | |
| Notice | Farmer | Records when and how it was picked | |
| Compare | Consumer | Looks at what was picked this week | `products.html` |
| Compare | Consumer | Reads what the price pays for (key moment) | `product.html` |
| Compare | Consumer | Decision: worth the price? YES: buys it. NO (dashed): looks for a tasting | |
| Taste | Consumer | Joins a tasting | `taste.html` |
| Taste | Tasting event | Lets people taste and ask the farmer | |
| Come back | Consumer | Decision: convinced? YES: buys it. NO (dashed): stays with the supermarket | |

| File | Template | Heading | What happens |
|---|---|---|---|
| `products.html` | browse | Picked this week | Product cards with price, "Picked yesterday" and "12 km away". Search field "Search products" and toggle "Picked in the last 2 days" |
| `product.html?p=<id>` | summary | the product's name | Price; "What the price pays for" with picked on, distance, grown by, how it is grown. Button "Taste it first" |
| `taste.html` | browse | Taste before you buy | `EventCard` list. Joining shows "You are on the list for Saturday 25 July 2026." |

**Data:** four products `{ id, name, price, picked, km, farm, how }` with `picked` dates 2026-07-17, 2026-07-17, 2026-07-16 and 2026-07-13; two free events, on 2026-07-25 and 2026-08-01. `product.html?demo` shows the first product. `pickedText(iso)` returns "Picked today", "Picked yesterday" or "Picked N days ago" against `TODAY`.

- [ ] **Step 1: Write the failing tests**

```js
// 'value: harvest age is worded'              'Picked yesterday' twice, 'Picked 2 days ago' once, 'Picked 5 days ago' once
// 'value: the filter leaves 3 products'
// 'value: search with no result'              'No product matches.' and 'Clear search' brings back 4
// 'value: an unknown product'                 product.html?p=zzz: 'Product not found.' and a link to products.html
// 'value: joining a tasting confirms the date'
// 'value: no sideways scroll at 320'
// 'process map'                            checkMap('perceived-value')
```

- [ ] **Step 2: See them fail. Step 3: `flow.md`, then `process-map.html` (with `self_check.py`), then screens, manifest entry and the link from the opportunity map. Step 4: run `rules/done.md` checks, all `PASS`.**

---

### Task 5: Credible Communication journey

**Files:** as Task 2, in `opportunity-journeys/credible-communication/`, screens `profile`, `harvest`, `preview`. No map image.

**Process map** (lanes: Farmer, App, Consumer)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Prepare | Farmer | Describes the farm and how it grows | `profile.html` |
| Prepare | Farmer | Picks, then adds product and date | `harvest.html` |
| Publish | App | Decision: is the date valid? NO (dashed): says what to correct | |
| Publish | Farmer | YES: checks the page as a buyer sees it, publishes (key moment) | `preview.html` |
| Be found | Consumer | Reads the profile and the harvest date | |
| Be found | Consumer | Decision: trusts it? YES: buys. NO (dashed): meets the farmer at the stand | |
| Keep fresh | App | Asks for a new date next week (assumed) | |

| File | Template | Heading | What happens |
|---|---|---|---|
| `profile.html` | form | Tell buyers who you are | Farm name, your story, how you grow. Button "Add this week's harvest" |
| `harvest.html` | form | What did you pick? | Product, picked on (DD/MM/YYYY). Button "See it as a buyer" |
| `preview.html` | summary | This is what buyers see | The profile as a buyer sees it. Button "Publish profile", then "Your profile is live." Link "Edit" to `profile.html` |

- [ ] **Step 1: Write the failing tests**

```js
// 'credible: empty fields are named'          'Enter your farm name.' and 'Say how you grow your food.'; the story is optional
// 'credible: a future or impossible date is refused'   19/07/2026 and 31/02/2026: 'Enter a date up to 18/07/2026 as DD/MM/YYYY.'
// 'credible: preview shows exactly what was typed'     including '<b>' typed as plain text
// 'credible: edit keeps the text'
// 'credible: a middle screen with no profile goes to profile.html'
// 'credible: no sideways scroll at 320 with a 60-letter farm name'
// 'process map'                            checkMap('credible-communication')
```

- [ ] **Step 2: See them fail. Step 3: `flow.md`, then `process-map.html` (with `self_check.py`), then screens, manifest entry and the link from the opportunity map. Step 4: run `rules/done.md` checks, all `PASS`.**

---

### Task 6: Market Access journey

**Files:** as Task 2, in `opportunity-journeys/market-access/`, screens `channels`, `offer`, `sent`. No map image.

**Process map** (lanes: Farmer, App, Sales channel, Consumer)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Look | Farmer | Has more harvest than regular buyers take | |
| Look | Farmer | Compares channels by time and fee | `channels.html` |
| Offer | Farmer | Enters the amount and price, sees what is left (key moment) | `offer.html` |
| Offer | Farmer | Decision: worth it? NO (dashed): back to the channels | |
| Offer | App | YES: sends the offer | `sent.html` |
| Sell | Sales channel | Decision: accepts? NO (dashed): the app suggests another channel (assumed) | |
| Sell | Farmer | YES: brings the harvest | |
| Sell | Consumer | Buys it there | |
| Come back | Farmer | Offers again next week | |

| File | Template | Heading | What happens |
|---|---|---|---|
| `channels.html` | browse | Where else could you sell? | Three cards: App listing (your time 10 min a week, fee 8%), Station pop-up (2 h, €15,00 a day), Organic store shelf (1 h, 25%). Button on each "Offer here" |
| `offer.html` | form | What can you offer this week? | Product, amount in kg, price per kg. Shows "You keep €…" as the numbers change. Button "Send offer" |
| `sent.html` | summary | Your offer is sent | Channel, offer, what you keep. Button "Offer somewhere else" |

**Produces:** `keeps(channel, kg, price): number` = kg × price less the percentage or the day fee.

- [ ] **Step 1: Write the failing tests**

```js
// 'market: keeps()'                           10 kg at €3,00: app 27.6, pop-up 15, store 22.5
// 'market: a loss is said plainly'            pop-up, 4 kg at €3,00: 'The fee is €3,00 more than you earn.'; sending is still allowed
// 'market: amount and price must be above 0'  'Enter an amount in kg, like 10.' and 'Enter a price, like 3,50.'
// 'market: a middle screen with no channel goes to channels.html'
// 'market: no sideways scroll at 320'
// 'process map'                            checkMap('market-access')
```

- [ ] **Step 2: See them fail. Step 3: `flow.md`, then `process-map.html` (with `self_check.py`), then screens, manifest entry and the link from the opportunity map. Step 4: run `rules/done.md` checks, all `PASS`.** In `flow.md` note that some interviewed farmers do not want to grow, so this journey is not for every farm.

---

### Task 7: Distribution journey

**Files:** as Task 2, in `opportunity-journeys/distribution/`, screens `orders`, `handover`, `confirmed`. No map image.

**Process map** (lanes: Farmer, App, Shared route or hub, Pick up place, Consumer)

| Band | Lane | Step | Screen |
|---|---|---|---|
| Collect orders | Consumer | Orders and chooses a pick up place | |
| Collect orders | App | Groups the orders by place | `orders.html` |
| Hand over | Farmer | Compares time and cost, chooses (key moment) | `handover.html` |
| Hand over | Farmer | Decision: shared handover? NO (dashed): drives to every place | |
| Hand over | App | YES: confirms one stop and what to prepare | `confirmed.html` |
| Deliver | Farmer | Packs and hands over once | |
| Deliver | Shared route or hub | Takes the orders to the places | |
| Deliver | Pick up place | Hands each order to its buyer | |
| Come back | App | Pays out what is left after the cost (assumed) | |

| File | Template | Heading | What happens |
|---|---|---|---|
| `orders.html` | summary | Orders for Tuesday | 14 orders for 3 pick up places, worth €210,00. Button "Choose how to hand over" |
| `handover.html` | form | How do you want to hand over? | Radios with time and cost: Shared route (20 min, €18,00), Drop at one hub (45 min, €8,00), Drive to all places (150 min, €24,00). Shows "You keep €192,00". Button "Confirm handover" |
| `confirmed.html` | summary | One stop on Tuesday | What to prepare, when and where, what it costs. Button "Change handover". Heading is "Three stops on Tuesday" for driving yourself |

- [ ] **Step 1: Write the failing tests**

```js
// 'distribution: what you keep follows the choice'   192,00 / 202,00 / 186,00
// 'distribution: confirming needs a choice'          'Choose how to hand over.'
// 'distribution: the heading matches the number of stops'
// 'distribution: confirmed.html with no choice goes to orders.html'
// 'distribution: no sideways scroll at 320'
// 'process map'                            checkMap('distribution')
```

- [ ] **Step 2: See them fail. Step 3: `flow.md`, then `process-map.html` (with `self_check.py`), then screens, manifest entry and the link from the opportunity map. Step 4: run `rules/done.md` checks, all `PASS`.**

---

### Task 8: Documents and hub

**Files:**
- Modify: `prototype.md`, `docs/README.md`, `docs/KNOWN-GAPS.md`, `AGENTS.md` (rule 5 and the "Start a prototype" row: mention `--opportunity`), `rules/done.md` (add `opportunities.html` to the list)
- Modify: `project/urban-farming/work/opportunity-map/opportunity-map.md`, `project/urban-farming/work/process-map/process-map.md`

- [ ] **Step 1:** In `prototype.md` add a table: opportunity, who, question, link to the journey's first screen. Write opportunity names, no item codes. In `process-map.md` keep the full-flow map and add the overview table: opportunity, process map, prototype, one row each. Set its `card_url` to `#/process-map` so the card opens the table. In `opportunity-map.md` add one line linking to `#/process-map`.
- [ ] **Step 2:** In `docs/KNOWN-GAPS.md` list per journey what is invented and not built, and that none has been tested with users.
- [ ] **Step 3:** From `project/urban-farming/` run `python3 ../../toolkit/tools/build-report.py`. Expected: 16 documents, no new warnings. Open `#/prototype` in the hub: both sections show. From `#/process-map` follow each row: opportunity, map and prototype all open.
- [ ] **Step 4:** Run every check in `rules/done.md` one last time, then ask the owner whether to commit and push.
