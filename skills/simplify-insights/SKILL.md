---
name: simplify-insights
description: Rewrite insight cards so they are short and easy to scan, and rate their severity with a reason. Use when insight cards are long, full of codes, or have no severity.
---

# Workflow: Simplify insight cards

Make each insight card one short paragraph a stakeholder reads in ten seconds, with short metadata and a severity that has a written reason. It changes the wording of a card, never its evidence.

*Status: draft. Try it on one card first, then the rest.*

| | |
|---|---|
| When | Insight cards are long, hard to scan, written in codes, or have no severity |
| Working files | `insights/I<n>.md`, only the cards the owner names |
| Related | `../../skills/add-insights/SKILL.md` (creates cards), `standards/severity-levels.md` (the 0 to 4 scale) |

## Rules

- Edit only the cards the owner names. Do one card first, show it, then do the rest.
- Never change the sources, the quotes or the numbers. Never set `resolution` to `fixed` or `accepted`.
- Body text has no item codes, no counts in brackets and no file paths. Say "a survey of 13 travellers" in words. Codes stay in the front matter.
- Do not translate or reword a quote.

## Step 1: Rewrite the Insight section (AI)

**Who:** AI
**Input:** One card, `insights/I<n>.md`
**Output:** The `## Insight` section, one short paragraph

**Instruction:**
> Rewrite the Insight section as one paragraph of at most three sentences: what people do or struggle with, why (from what they said), and what it means for the design. Use plain words. Keep every claim the old text made and add none. Remove item codes, counts in brackets and file paths. If the old text states something the Sources do not support, say so in the reply instead of keeping it.

**Check:** Can a stakeholder read it in ten seconds? Does each claim still appear in Sources?
**Failure sign:** A new claim; a lost caveat; the paragraph longer than the old one.

## Step 2: Shorten the metadata (AI)

**Who:** AI
**Input:** The same card
**Output:** `rank_reason` and `evidence` in the front matter

**Instruction:**
> Rewrite `rank_reason` as one short sentence: why this card ranks where it does, and how sure we are. Rewrite `evidence` as two short sentences at most, the strongest facts only, with the figures exactly as they are in the Sources. No item codes.

**Check:** Are the figures identical to the Sources?
**Failure sign:** A rounded or changed figure; `rank_reason` that repeats the title.

## Step 3: Rate the severity (YOU decide)

**Who:** AI proposes, YOU decide
**Input:** The card and `standards/severity-levels.md`
**Output:** `severity` in the front matter and a two-sentence `## Severity` section

**Instruction:**
> Propose a severity from 0 to 4 using the scale in the standards file. Weigh how many people meet it, how often, and what it costs them (a detour, a block, a loss). Write the reason in two sentences in plain words: who meets it and how often, then the cost and what happens if nothing changes. Do not use the number of quotes as the reason.

**Check:** Does the reason name the cost to the traveller, not only the count?
**Failure sign:** Every card gets the same severity; "high because many people said it".

## Step 4: Rebuild and read the warnings (YOU)

Run `python3 ../../toolkit/tools/build-report.py`. Open two edited cards in the report and compare them with the old text. The warning count must not go up.

**Failure sign:** A new warning about the edited cards.
