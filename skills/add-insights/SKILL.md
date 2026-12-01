---
name: add-insights
description: Turn new research (interview, survey, test results) into linked items. Use when there is new research to add.
---

# Workflow: Add insights from new research

Turn a new piece of research (interview, survey, test results) into insights in `insights/`, so each new insight shows on the Insights page and links to the insights it relates to. An insight that repeats one the hub already has is merged into it, not added twice.

*Status: draft. Try it on a real document and adjust it to how you work before you rely on it.*

| | |
|---|---|
| When | After you add a research file to `work/` (or `work/<name>/index.md`) and want to bring what was learned into the hub |
| Before | Anonymise the data, save a checkpoint (commit or copy the folder) |
| Working file | None. The result is written into `insights/` and the document's `supports` property |
| Related | `../../toolkit/tools/new-item.py` (creates insights), `../../skills/refresh-hub/SKILL.md` (checks the warnings afterwards) |

The hub does **not extract insights by itself** from files in `work/`. This workflow is the step that does that, and you approve before any file is created.

## Step 1: Propose (AI)

**Who:** AI
**Input:** The new document (a single file), the list of existing items in `insights/` (codes and titles), `standards/principle-checks.md`
**Output:** A proposal table right in the chat. **No file is created yet.**

**Instruction:**
> Read the new document. Propose the insights that are in that document itself, one table row per insight with: (1) a short excerpt or quote code as the source, (2) the area it belongs to (a topic, free text), (3) a one-sentence title, (4) its links to existing insights using codes that really exist, (5) whether it **repeats** an existing insight (then say which code, and propose to **merge** into it), **reinforces** one, **contradicts** one, or is **new**, (6) how sure it is, as strong, medium or weak, with the number of people behind it.
>
> Rules: use only what is in the document, do not infer more. Say how many people or notes stand behind each insight. Propose a new insight only when it is not in the list yet; if it says the same as an existing one, propose a merge instead. Write each insight as: what people do or struggle with, why (from what they said), what it means for the design. If an insight contradicts an existing item, say so clearly and do not merge them. Do not set `resolution` to `fixed` or `accepted`, and do not pick a severity yourself: leave it empty for me to decide.

**Check:** Open the document and cross-check any three rows: is the source really there?
**Failure sign:** An insight with no source in the document; an item code in the relationship column that does not exist; the AI merged a contradicting insight into an old item without saying so; a duplicate proposed as new.

## Step 2: Decide (YOU)

**Who:** YOU
**Input:** The proposal table from step 1
**Output:** The list of approved rows, with your edits

For each row pick one: keep it as a new insight, merge it into the existing insight it repeats, edit the title or the links, or cut it. For each kept row, say the severity (0 to 4) and why yourself (or leave it empty and fill it in later).

**Check:** Can you defend each kept row by pointing to a passage in the document?
**Failure sign:** Keeping a row only because the AI wrote it in a way that sounds reasonable.

## Step 3: Merge or create (AI)

**Who:** AI
**Input:** The rows approved in step 2
**Output:** Edited insights for the merged rows, new files `insights/I<n>.md` for the others

**Instruction:**
> For a row approved as a **merge**: edit the existing insight file only. Rewrite its Insight section in the three-part form, add the new quotes to Sources with how many people stand behind them, update `strength` and the Limitations if they changed. Keep everything else. For a row approved as **new**: run `python3 ../../toolkit/tools/new-item.py --title "..." --links <codes> --source "<quote or document>" --strength <strong, medium or weak> --severity <0 to 4 if you rated it> --no-build`. Do not overwrite files. After creating them, fill in the content of each file with what is in the document, with its source. If the command says a code does not exist, stop and ask me, do not guess.

**Check:** Open two of the files: do the title, the links and the source match the row you approved? For a merge, is the old content still there?
**Failure sign:** More files were created than rows approved; a merge that overwrote the old sources; a new file for something that was approved as a merge.

## Step 4: Link the document (AI)

**Who:** AI
**Input:** The new document and the codes of the insights just created, merged into or affected
**Output:** The `supports` property in the head of the document

**Instruction:**
> Fill the document's `supports` with the codes of the items just created and of the existing items that the document reinforces or contradicts. Edit only this property; do not edit the content of the document.

**Check:** Open the document in the report: does the "Supports" line list exactly the right items?
**Failure sign:** `supports` points at an unrelated item.

## Step 5: Rebuild and read the warnings (YOU)

**Who:** YOU
**Input:** The whole hub
**Output:** A new `index.html`

Run `python3 ../../toolkit/tools/build-report.py`, open the **Insights** page to see the new items, then read the warnings on the Overview: an insight with no source, no link or no severity is what to do next. If you want this piece of research to show on the Evidence page in Stages, add the file name to the **From work** column of the `evidence` row in `stages/README.md`.

**Check:** Can each insight you approved be found in Insights, and traced back to the document?
**Failure sign:** A new insight is linked to nothing (the report warns that it is not linked to another insight).
