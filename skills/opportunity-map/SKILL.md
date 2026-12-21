---
name: opportunity-map
description: Draw the same opportunities as two or three maps in one HTML file with horizontal tabs. Use when you have opportunities and want to show that a product has more than one way to map them.
---

# Workflow: Opportunity maps in one tabbed page

Draw the same opportunities from different starting points (the outcome, the problem statement, the journey) and put them in **one HTML file with one tab per map**. Students and stakeholders see that there is more than one opportunity map, and the page stays one file to embed in the report.

*Status: draft. Try it on a real project and adjust it to how you work before you rely on it.*

| | |
|---|---|
| Working file | `work/opportunity-mapping.md` (one page, three map sections) and `work/opportunity-mapping-diagram/opportunity-map.html` (the picture) |
| Sources | The outcome and opportunities in `work/problem-brief.md`, the problem statements, `work/journey-map.md` |
| Related | `../../skills/framing/SKILL.md` (where the opportunities come from), `../../skills/diagram-design/SKILL.md` (drawing), `templates/tabbed-maps.html` (the page shell), `examples/travel-buddy-opportunity-map.html` (the finished sample, do not copy its content) |

## The three maps

| Tab | Starts from | Answers | Shape |
|---|---|---|---|
| 1 | The outcome | Which opportunity and solution moves the number we want? | Outcome, opportunities, solutions |
| 2 | The problem statement | Which questions solve the problem, and which bets do we test under each? | Problem, "How might we" questions, design bets |
| 3 | The journey | Where in the trip does each opportunity show up? | Stage columns, the opportunities under the stage where they appear |

Two maps are enough if the project has no journey map yet. Every map uses the **same opportunities**, in the same order.

## Rules

- **Tab label = the subject the map solves**, not the method. "Increase sign-up to 25% or more", not "From the outcome". The question the map answers goes in one line under the heading.
- No numbers or item codes in the labels. No "Test:" lines on the boxes: keep the tree to outcome, opportunity, solution.
- Mark the opportunity to test first once, with an accent outline and a small label.
- A map is a picture of the page text. If a box is not on the page, it does not go on the map.

## Step 1: Write the page

**Who:** YOU, with the AI drafting
**Input:** The sources above
**Output:** `work/opportunity-mapping.md`: a table "Three ways to map the same opportunities", then one section per map (the first holds the opportunity and solution tables), and a shared "What this cannot tell us"

**Check:** Does each map section use the same opportunities, in the same order?
**Failure sign:** A map with an opportunity the others do not have; solutions written as features with no assumption behind them.

## Step 2: Draw each map (AI)

**Who:** AI
**Input:** The page from step 1, `../../skills/diagram-design/SKILL.md`
**Output:** One inline SVG per map, width 1280

**Instruction:**
> Draw each map as an inline SVG with viewBox width 1280. Use the page's own words for every box, no more than two lines per box. Opportunity boxes in one row, evenly spaced; solutions or bets stacked below their opportunity with an elbow connector. Add a legend line at the bottom. Give every SVG a `<title>` and a `<desc>`. Do not invent a box that is not on the page.

**Check:** Open each SVG alone: is any text cut off or overlapping?
**Failure sign:** Text wider than its box; a connector crossing another box; a legend that does not match the boxes.

## Step 3: Put them in one tabbed file

**Who:** AI
**Input:** `templates/tabbed-maps.html` and the SVGs from step 2
**Output:** `work/opportunity-mapping-diagram/opportunity-map.html`

**Instruction:**
> Copy the template. Replace each placeholder: tab labels, headings, the one-line question, and paste each SVG into its panel. Give every SVG unique ids by adding a suffix (`-1`, `-2`, `-3`) to the arrow marker, title and desc ids, and update the references. Keep the template's script: it provides click, left and right arrow keys, Home and End, and `#map-1` to `#map-3` in the address. Remove the other source files once the combined file works.

**Check:** Open the file. Click each tab, press the arrow keys, open it with `#map-3`.
**Failure sign:** Two SVGs sharing an id; the arrows of one map disappearing when another tab is open; a tab label longer than the tab bar on a narrow window.

## Step 4: Link and rebuild

**Who:** AI
**Input:** `work/opportunity-mapping.md`
**Output:** The `media` property with the one file and `embed: true`; a rebuilt report

Add `media: ["opportunity-mapping-diagram/opportunity-map.html"]` and `embed: true` to the page's head. Then run `python3 ../../toolkit/tools/build-report.py` and open the page: one embedded picture with the tabs.

**Check:** Does the embedded picture show the tabs, and does each tab switch?
**Failure sign:** The page still lists three separate files.
