# Travel Buddy Persona and Journey Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite the persona page and the journey map page of the travel-app project in the shape of the workspace templates, and add the two missing rows (what they think, pain points) to the journey map picture.

**Architecture:** Same approach as the opportunity page: the page (`.md`) is the single source and follows its template; the picture (`.html`) shows the same content. All content comes from material the project already has (original persona document, user-voice synthesis, the five opportunity insights, the current map). Nothing is invented; a guess is marked `assumed`.

**Tech Stack:** Markdown with YAML front matter, one standalone HTML file with inline SVG, `toolkit/tools/build-report.py`.

**Spec:** the owner's answers in this session (under Global Constraints), `skills/user-voice-synthesis/templates/persona.md` and `skills/customer-journey-map/templates/journey-map.md`.

## Global Constraints

- Persona page: **one file, three personas** (`work/personas.md`), each persona written with the persona template's six parts: Who, Goals and motivations, Frustrations and behaviours, Evidence, Quote, Design implications. Source for the facts: `work/original-docs/06_User_Personas.md`. Do not add a file or a folder.
- Journey map page (`work/journey-map-diagram/index.md`): follow `skills/customer-journey-map/templates/journey-map.md`: Scope, Journey, Moments that matter, Opportunities, What this cannot tell us.
- The journey is the one of **Aisha** (the traveller who plans seriously but flexibly), five stages as in the current map: Awareness, Consideration, Decision, Service, Loyalty.
- "What they think" uses only the four real interview quotes in `work/user-voice-synthesis.md`: Consideration ("If a restaurant shows up on TikTok…"), Decision ("I wish there was an easier way to gather…"), Service ("I don't really know how to find the right local person to ask."), Loyalty ("I think, 'I'll remember this later,'…"). Awareness has no quote: write `assumed` and no quote.
- Picture: add two rows to `journey-map.html`, **What they think** (after Actions) and **Pain points** (after Touchpoints). Keep every other row, the feeling curve and the colours.
- Pain points come from the persona's frustrations and the opportunity insights; do not state a figure the sources do not give.
- Body text has no item codes (I1, H2, O3, P1), no counts in brackets such as "(n=13)", no file paths, no skill names. A sample size is written in words ("a survey of 13 travellers and one interview"). Codes stay in front matter. Full rule: `rules/ai-rules.md`.
- Keep each page's front matter: type, `supports`, `embed: true` on the journey page. Rewrite `summary` and `takeaways` only if they no longer fit.
- Never read `_personal/` or `work/sources/_raw-private/`. Do not edit anything under `toolkit/`.
- Commit only when the owner says "Lưu lại" (project rule); the commit steps below are therefore left to the owner.

## Review Focus

- A quote is not word for word from the synthesis, or is given to the wrong stage. Pinned in Task 2 (check 4).
- The persona pages and the journey disagree on what Aisha does or feels. Pinned in Task 2 (check 6).
- A persona detail is stated without source, for example an age or a city that the original does not give. Pinned in Task 1 (check 5).
- The inserted rows push text out of its column or leave a gap in the picture. Pinned in Task 3 (checks 3 and 4).
- The report loses a page after the rewrite. Pinned in Task 4.

---

## File Structure

- Modify: `project/travel-app/work/personas.md`: three personas, persona template.
- Modify: `project/travel-app/work/journey-map-diagram/index.md`: journey page, journey template.
- Modify: `project/travel-app/work/journey-map-diagram/journey-map.html`: two inserted rows.
- Rebuilt: `project/travel-app/index.html`.
- Read only: the two templates, `work/original-docs/06_User_Personas.md`, `work/user-voice-synthesis.md`, `insights/I1.md` to `I5.md`, `work/opportunity-mapping/index.md`.

## The journey content (decided; used by Tasks 2 and 3)

| | Awareness | Consideration | Decision | Service | Loyalty |
|---|---|---|---|---|---|
| Feeling (from the current map) | Curious, but wary | Confident when sources agree | Tired of copying by hand (lowest point) | Free and confident (highest point) | Regret for lost details |
| Thinks (quote) | assumed, no quote | "If a restaurant shows up on TikTok, Google Maps, travel groups, and is also recommended by someone I know, I feel much more confident about trying it." | "I wish there was an easier way to gather, organize, and manage everything in one place instead of jumping between so many apps." | "I don't really know how to find the right local person to ask." | "I think, 'I'll remember this later,' or 'I'll organize everything when I get home,' but that doesn't always happen." |
| Pain points | She cannot tell a local's tip from a tourist's, and highly rated places disappoint | She checks the same place in several sources to be sure | She copies the shortlist by hand into a spreadsheet, and an AI itinerary has nowhere to go | A third of the plan changes on the spot, and she has no safe way to find a local | She forgets restaurant names and what made a place good |

Actions, touchpoints, opportunities, business goals, KPI targets, decisions, hypotheses and prototype problems stay exactly as they are in the current picture; the page's Journey table copies actions, touchpoints and opportunities from it.

Moments that matter (decided): (1) Decision, the lowest point, where the shortlist is copied by hand: the first place to intervene. (2) Loyalty, where details are forgotten and the product has no design yet. (3) Consideration, where agreement between sources is what builds confidence.

---

### Task 1: Rewrite the persona page

**Files:**
- Modify: `project/travel-app/work/personas.md`

**Interfaces:**
- Consumes: the persona template's six parts and the original persona document's tables, goals, frustrations, motivation, expectation, personality, key data and persona quotes.
- Produces: persona names Aisha, Marco, Ji-yeon and their one-line types (the Explorer and Pragmatic Planner, the Connector, the Documenter), which Task 2 uses.

- [ ] **Step 1: Write the failing check.** Save as `/tmp/persona_check.py` (throwaway). It asserts: (1) front matter unchanged in type, `supports` I1, I3, I4; (2) exactly three `##` sections, one per persona, then optionally `## Side by side` and `## What this cannot tell us`; (3) each persona section has the `###` parts Who, Goals and motivations, Frustrations and behaviours, Evidence, Quote, Design implications, in that order; (4) each Quote part has a line starting `> `; (5) every number in a Who part (age, city, trips) also appears in `work/original-docs/06_User_Personas.md`; (6) the body has no match for `\bI\d+\b`, `\bH\d+\b`, `\bP\d\b`, `n\s*=\s*\d`, `\.md`, `\.html`; (7) each Evidence part contains the word `survey` and the words `13 travellers`.
- [ ] **Step 2: Run it and confirm it fails.** `python3 /tmp/persona_check.py` → FAIL on check 2 (the body is empty).
- [ ] **Step 3: Write the page.** For each persona: Who (name, age, job, place, how often they travel, style, one sentence); Goals and motivations (merge the original's goals and motivation); Frustrations and behaviours (frustrations plus the personality lines that show behaviour); Evidence (the survey of 13 travellers and one interview, then the key data of the original in words, with the survey figures it states); Quote (the persona quote of the original, with "persona quote built from the survey and interview"); Design implications (from the expectation lines, as what the product must do). Add `## Side by side` (the summary matrix, without hypothesis codes) and `## What this cannot tell us` (a small, young sample; one interview; whether "no cost" is a dealbreaker for the Connector is unconfirmed; the Documenter's aspiration is confirmed by one person).
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/persona_check.py` → PASS.

### Task 2: Rewrite the journey map page

**Files:**
- Modify: `project/travel-app/work/journey-map-diagram/index.md`

**Interfaces:**
- Consumes: the journey content table above; the current picture's actions, touchpoints and opportunities; the persona names from Task 1.
- Produces: the five stage names, the row labels `What they do`, `What they think`, `How they feel`, `Touchpoints`, `Pain points`, `Opportunities`, `Source`, and the quotes, which Task 3 copies into the picture.

- [ ] **Step 1: Write the failing check.** Save as `/tmp/journey_check.py`. It asserts: (1) front matter has `type: "customer-journey-map"`, `embed: true` and `supports` I1 to I5; (2) the headings, in order, are Scope, Journey, Moments that matter, Opportunities, What this cannot tell us; (3) the Journey table has the header `| | Awareness | Consideration | Decision | Service | Loyalty |` and seven rows with exactly the seven row labels above; (4) the four quotes in the Thinks row occur word for word in `work/user-voice-synthesis.md`, each in the right column, and the Awareness cell is exactly `assumed`; (5) the Scope table names Aisha, a goal, a situation, a trigger and a desired outcome; (6) the Opportunities part lists five lines whose text matches the five opportunity names in `work/opportunity-mapping/index.md` by their first four words; (7) forbidden patterns as in Task 1.
- [ ] **Step 2: Run it and confirm it fails.** `python3 /tmp/journey_check.py` → FAIL on check 2.
- [ ] **Step 3: Write the page.** Keep the front matter and the closing honesty line; replace the body with the five template sections. Scope: Aisha, goal "plan a trip seriously but flexibly and keep a record of it", situation, trigger (sees a place on social media), desired outcome (one place instead of many tools). Journey: the seven rows, filled from the journey content table and the current picture; mark any cell the sources do not support `assumed`. Moments that matter: the three decided above, each with its reason. Opportunities: the five opportunities by name, as plain lines. What this cannot tell us: feelings from one interview, Awareness has no quote, KPI targets unconfirmed, problems from a simulated test, only one persona is mapped.
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/journey_check.py` → PASS.

### Task 3: Add two rows to the journey picture

**Files:**
- Modify: `project/travel-app/work/journey-map-diagram/journey-map.html`

**Interfaces:**
- Consumes: the quotes and pain points of the journey content table, copied from Task 2's page.
- Produces: rows labelled `THINKS` (between ACTIONS and TOUCHPOINTS) and `PAIN POINTS` (between TOUCHPOINTS and OPPORTUNITY), in the same row style as ACTIONS and TOUCHPOINTS.

- [ ] **Step 1: Write the failing check.** Save as `/tmp/journey_map_check.py`. It asserts: (1) the `<svg>` parses as XML; (2) the text `THINKS` and `PAIN POINTS` exist, with `THINKS` y between ACTIONS y and TOUCHPOINTS y and `PAIN POINTS` y between TOUCHPOINTS y and OPPORTUNITY y; (3) every text line in the new rows is at most 38 characters at font-size 11, so it fits a 256-wide column from x = column left + 12; (4) the `viewBox` height grew by exactly the sum of the two inserted row heights, and no element's y exceeds it; (5) the quote lines joined per column equal the quotes in `index.md`, with straight quotation marks replaced as the picture already does.
- [ ] **Step 2: Run it and confirm it fails.** Expected: FAIL on check 2.
- [ ] **Step 3: Insert the rows.** Write a one-off script (not committed) that: sets row heights from the longest cell (about 18 px per text line plus 24 px of padding); shifts every `y`, `y1`, `y2` and `cy` greater than the insertion line, and every y in `points`, by the inserted height, once per insertion, bottom insertion first; adds a divider line, a mono row label (same style as ACTIONS) and the cell texts at font-size 11 in the ink colour; leaves the feeling curve and its circles alone because they sit above the insertion lines. Update the SVG `<desc>` to mention the two rows.
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/journey_map_check.py` → PASS.
- [ ] **Step 5: Look at it.** Open the file in the browser pane at 1440 pixels wide. Expected: five columns line up, the new rows read as part of the table, no overlap with the rows below.

### Task 4: Rebuild the report and check

**Files:**
- Rebuilt: `project/travel-app/index.html`

- [ ] **Step 1:** From `project/travel-app` run `python3 ../../toolkit/tools/build-report.py`. Expected: no warning mentioning personas or the journey map, other than the ones present before the change.
- [ ] **Step 2:** From the workspace root run `python3 toolkit/tools/check-toolkit.py`. Expected: `toolkit OK`.
- [ ] **Step 3:** Open the report at the Define stage and open both pages. Expected: three personas with six parts each; the journey page with the table and the embedded picture.
- [ ] **Step 4:** Leave the files uncommitted; the owner says "Lưu lại".

## Self-Review

- **Coverage:** persona template (Task 1), journey template (Task 2), the two new rows (Task 3), report (Task 4). The owner's two answers are in Global Constraints.
- **Names:** stage names, row labels and quotes are defined once, in the journey content table; Task 2 produces them and Task 3 checks them against the page.
- **Proportion:** four tasks, three throwaway checks and one throwaway shifting script.
- **Known gaps:** Awareness has no quote and stays `assumed`; only Aisha is mapped, so Marco and Ji-yeon have no journey.
