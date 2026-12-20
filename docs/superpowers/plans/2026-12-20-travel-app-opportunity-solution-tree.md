# Travel Buddy Opportunity Solution Tree Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite `project/travel-app/work/opportunity-mapping/index.md` in the shape of the workspace's Opportunity Solution Tree template, and redraw `opportunity-map.html` so it shows the same four levels.

**Architecture:** The template `skills/framing/templates/opportunity-solution-tree.md` is the standard. The page keeps its current front matter (`supports` I1 to I5) and gains the template's sections. All content comes from material the project already has (problem brief, five opportunity insights, original solution pool, test plan); nothing new is invented. The HTML map is a hand-edited SVG in the existing style, redrawn from three levels (problem, opportunity, bet) to four (outcome, opportunity, solution, assumption to test).

**Tech Stack:** Markdown with YAML front matter, one standalone HTML file with inline SVG, `toolkit/tools/build-report.py` to rebuild the report.

**Spec:** the owner's three answers in this session (recorded under Global Constraints) and `skills/framing/templates/opportunity-solution-tree.md`.

## Global Constraints

- Standard: Opportunity Solution Tree (outcome → opportunity → solution → assumption to test), as in `skills/framing/templates/opportunity-solution-tree.md`.
- One outcome only: "Visitors who press Save sign up", target 25% or more, baseline none yet, **not confirmed** (from `work/problem-brief.md`).
- Opportunities are user needs, not features and not how-might-we questions: "[user] needs [outcome] because [insight]".
- Solutions come from the existing solution pool (`work/original-docs/07_Solution_Pool.md`) and the six design bets already in the current page. Do not invent solutions. Each opportunity has **two or more** solutions.
- Each solution has one biggest assumption and one cheapest way to test it. Use the six tasks in `work/test-plan.md`; where no test exists write "not decided yet".
- Body text has no item codes (I1, SP codes such as D1 or P3, H2), no counts such as "n=13", no file paths, no skill names. Codes stay in the front matter (`supports`). Full rule: `rules/ai-rules.md`.
- Keep front matter: `type` changes to `"opportunity-solution-tree"`; keep `stage: "Define"`, `status: "draft"`, `supports` I1 to I5 and `embed: true`. Rewrite `summary` and `takeaways`.
- Never read `_personal/` or `work/sources/_raw-private/`. Do not edit anything under `toolkit/`.
- Write plain English. Do not state a figure the sources do not give.

## Review Focus

- A solution appears under an opportunity it does not serve: the tree must match the "Serves opportunity" column. Pinned in Task 1 (check 3).
- A decision is stated as proven: the survey is a small sample, mostly young people in Asia, so the ranking is a starting order. Pinned in Task 1 (check 5).
- The map and the page disagree on a name, so a reader sees two trees. Pinned in Task 2 (check 2).
- Text in an SVG box runs past the box on a narrow screen. Pinned in Task 2 (check 3).
- The report loses the page or its embed after the type changes. Pinned in Task 3.

---

## File Structure

- Modify: `project/travel-app/work/opportunity-mapping/index.md`: the page, the single source of the tree's content.
- Modify: `project/travel-app/work/opportunity-mapping/opportunity-map.html`: the picture of the same tree. Shown by the page through `embed: true`.
- Rebuilt, not edited: `project/travel-app/index.html` via `build-report.py`.
- Read only: `skills/framing/templates/opportunity-solution-tree.md`, `work/problem-brief.md`, `work/original-docs/07_Solution_Pool.md`, `work/test-plan.md`, `insights/I1.md` to `I5.md`.

## The tree (decided content, used by both tasks)

Outcome: more visitors who press Save go on to sign up (25% or more; no baseline; not confirmed).

| # | Opportunity (user need) | Solutions (exact names) | Biggest assumption |
|---|---|---|---|
| 1 | Travellers need to plan flexibly in one place, because they copy by hand between many tools and part of the plan changes on the spot | One-tap save with AI itinerary import; Living shortlist; Offline access | People will paste an AI plan into the app instead of keeping it in their own notes |
| 2 | Travellers need local tips they can judge as honest, because they trust a place only when unrelated sources agree | Tips show who wrote them and how many agree; Safety notes on places | People read the author and agreement signal before they decide |
| 3 | Travellers need a trip record that does not depend on writing it, because most stop within a day or two | Self-building journal; Private by default, shared with chosen people | People accept background location logging if the journal stays private |
| 4 | Travellers need to ask locals for advice safely and for free, because they only do it when they can see who the person is | Two-way exchange with verified profiles; Interest and style matching | There are enough locals willing to take part (supply side not yet researched) |
| 5 | Travellers need to see what the app gives before they pay or share location, because price is the main reason they stop before trying | Browse free, ask for sign-up only when saving; Free core with paid extras | People will sign up at the moment they save, once they have seen value |

Impact and confidence come from the insights: opportunities 1, 2 and 5 are high impact, 3 and 4 medium. Confidence is high for 1, 2 and 5 (several sources agree) and low for 3 (unclear whether it is behaviour or wish) and 4 (supply side not researched). Where to test first: opportunity 1, with one-tap save with AI import and the living shortlist, because it ranks first, has high impact and is the step right before the Save sign-up in the outcome.

---

### Task 1: Rewrite the page as an Opportunity Solution Tree

**Files:**
- Modify: `project/travel-app/work/opportunity-mapping/index.md`

**Interfaces:**
- Consumes: the tree table above; the section order of `skills/framing/templates/opportunity-solution-tree.md`.
- Produces: solution names and opportunity names, spelled exactly as in the table, which Task 2 copies into the SVG.

- [ ] **Step 1: Write the failing check.** Save as `/tmp/ost_check.py` (a throwaway, not committed). It reads the page and asserts:
  1. front matter has `type: "opportunity-solution-tree"`, `supports` with I1 to I5, `embed: true`;
  2. the headings, in order, are `Desired outcome`, `Tree`, `Opportunities`, `Solutions`, `Where to test first`, `What this cannot tell us`;
  3. the Opportunities table has 5 rows and the Solutions table has at least 10 rows, and every opportunity number from 1 to 5 appears in the "Serves opportunity" column at least twice;
  4. the body (after the front matter) contains no match for `\bI\d+\b`, `\b[A-Z]\d\b`, `n=\d`, `\.md`, `/`-separated paths;
  5. the body contains the words `not confirmed` and `starting order`.
- [ ] **Step 2: Run it and confirm it fails.** `python3 /tmp/ost_check.py` → FAIL on check 1 (type is still `opportunity-map`).
- [ ] **Step 3: Rewrite `index.md`.** Follow the template's section order. `## Tree` keeps the code-block tree with each opportunity's evidence in words; `## Opportunities` is the table `# | Opportunity | Affected users | Evidence | Impact | Confidence` with the five rows from the tree table; `## Solutions` is `Solution | Serves opportunity | Biggest assumption | Cheapest way to test`, ten rows. Evidence is written as the kind of source ("survey and interview", "survey only"), never as a code or a count. Rewrite `summary` and `takeaways` (three lines) to describe the tree. Keep the closing line that the page opens as the map.
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/ost_check.py` → PASS.
- [ ] **Step 5: Commit.** `git add project/travel-app/work/opportunity-mapping/index.md` then `git commit -m "Opportunity mapping: viết lại theo Opportunity Solution Tree"`.

### Task 2: Redraw the map to four levels

**Files:**
- Modify: `project/travel-app/work/opportunity-mapping/opportunity-map.html`

**Interfaces:**
- Consumes: the opportunity and solution names from Task 1 (the tree table).
- Produces: the same names in SVG `<text>` lines, plus a title, description and `aria-label` that say "outcome, opportunities, solutions and assumptions to test".

- [ ] **Step 1: Write the failing check.** Save as `/tmp/map_check.py`. It asserts:
  1. the file parses as XML inside the `<svg>` (use `xml.dom.minidom` on the extracted `<svg>…</svg>`);
  2. every solution name and the short form of each opportunity from the tree table occurs in the SVG text, and the same names occur in `index.md`;
  3. no `<text>` line is longer than its box allows: for each box, `len(line) * 6.4 <= box width - 16` (font-size 12 uses about 6.4 units per character; font-size 10 uses 5.4);
  4. the SVG contains the words `OUTCOME`, `OPPORTUNITY 1` to `OPPORTUNITY 5`, `SOLUTION`, `TEST`, and one element marked `TEST FIRST`.
- [ ] **Step 2: Run it and confirm it fails.** Expected: FAIL on check 4 (no OUTCOME).
- [ ] **Step 3: Redraw.** Keep the existing `<style>`, fonts, colours (`#2d3142` ink, `#4f5d75` muted, `#bf4520` accent), arrow marker and frame. New `viewBox="0 0 1280 760"`. Level 1: one outcome box centred at the top, accent fill (as THE PROBLEM was). Level 2: five opportunity boxes, 216 wide, centres at x 160, 400, 640, 880, 1120, written as short need statements (two lines). Level 3: under each opportunity, two solution boxes stacked, 216 wide, each with the solution name on one or two lines. Level 4: under each solution, one muted line "Test: …" with the assumption in four to six words. Connect with the existing elbow-path style. Mark opportunity 1 with an accent outline and the label `TEST FIRST`. Update `<title>`, `<desc>`, the page `<h1>` ("Travel Buddy: from the outcome to what we test") and the legend text at the bottom to the four level names.
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/map_check.py` → PASS.
- [ ] **Step 5: Look at it.** Open the file in the browser pane at 1280 and 390 pixels wide. Expected: no text outside a box, no overlapping boxes, the strip scrolls sideways on the narrow screen (the existing `.scroll` wrapper). Fix any overflow before moving on.
- [ ] **Step 6: Commit.** `git add project/travel-app/work/opportunity-mapping/opportunity-map.html` then `git commit -m "Opportunity map: vẽ lại bốn tầng, outcome đến assumption"`.

### Task 3: Rebuild the report and check

**Files:**
- Rebuilt: `project/travel-app/index.html`

- [ ] **Step 1: Rebuild.** From `project/travel-app`: `python3 ../../toolkit/tools/build-report.py`. Expected: no new warning that mentions `opportunity-mapping`; the "Opportunity solution tree" label appears for the page in the report; the map still embeds.
- [ ] **Step 2: Check the toolkit.** From the workspace root: `python3 toolkit/tools/check-toolkit.py`. Expected: exits without an error about the travel-app.
- [ ] **Step 3: View the page.** Open `project/travel-app/index.html` at the Define stage and open the page. Expected: the six sections, the five-row opportunity table, and the embedded map.
- [ ] **Step 4: Save.** Follow Save and publish steps 1 to 4 in `project/travel-app/AGENTS.md` when the owner says "Lưu lại" (the plan does not commit on its own).

## Self-Review

- **Coverage:** standard (Constraints, Task 1), one outcome (Constraints, Task 1 and 2), solutions from the pool with two or more per opportunity (tree table, Task 1 check 3), map update (Task 2), report rebuild (Task 3).
- **Names:** solution and opportunity names exist once, in the tree table; Task 1 produces them and Task 2 checks them against the page.
- **Proportion:** three tasks, no code beyond two throwaway checks.
- **Known gaps:** the cheapest tests for solutions beyond the six prototype tasks are written "not decided yet". Targets for the outcome stay unconfirmed because there is no real product owner.
