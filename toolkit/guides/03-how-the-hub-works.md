# How the Hub Works

The hub is where you record **what the project decided and why**. Each design decision is linked back to the user need behind it, so anyone can ask "why did we do this?" and trace the answer.

The word "hub" here is the common name for the whole body of content of the project and the `index.html` report that displays it. This page has two parts: **Read the hub**, for everyone, and **Update the hub**, for the person who keeps the hub.

---

# Read the hub

## Where to see the hub

Double-click the `index.html` file in the project folder: it opens in the browser, nothing to install. The left menu has six sections, each matching a folder of the same name:

| Section | Folder | What you see |
|---|---|---|
| **Overview** | `README.md` | Where the project stands: the number of items of each type, the gates, what needs review (warnings), and how far decisions are linked back to needs |
| **Context** | `context/` | What the product is, who the users are, the data rules, the design system |
| **Stages** | `stages/` | The story of the project stage by stage: scope, evidence, problem brief, the directions explored, findings, handoff. Assembled from the files in `work/` and the items in `insights/`, not written separately |
| **Work** | `work/` | Everything made in the project: working files, competitor analysis, personas, surveys, wireframes, prototype |
| **Insights** | `insights/` (`I1.md`, `I2.md`...) | All the insights, one file each. You can filter by severity, search, and view them as Cards, Tree (grouped by area) or a table |
| **Standards** | `standards/` | The yardsticks to check against: gates, principle checks, severity levels |

## One kind of item: the insight

Everything the project learns, decides or measures is an **insight**: one file, one standard shape. There are no types.

| Section | What it says | Example |
|---|---|---|
| **Insight** | What we learned, in two or three sentences | "Travellers use 8 to 10 tools per trip and copy between them by hand" |
| **Sources** | Where it comes from: quotes, documents, tests, with how many people | "Survey n=13; interview P1" |
| **Severity** | 0 to 4, and why. Empty if not rated yet | "3: the task cannot be finished without a workaround" |
| **Limitations** | What the sources do not tell us | "A sample of 13, skewed to young people in Asia" |
| **Implication** | What it means for the design or the decision, and what to do next | "Build one-tap save first" |
| **Links** | The other insights it supports, contradicts or depends on | "I6 — supports" |

A need, a belief, a design decision, a test result, a usability problem and a measured number all fit this shape. The link between insights replaces the old chain of types.

## A few things to know when reading

- **The ⚠ sign** means that spot needs a second look, it is not an error. It may be an insight with no source, no link, or a severity 3 or 4 that is still open.
- **assumed** is a number nobody has confirmed. Do not treat it as fact.
- **A source that is simulated or only planned** is not evidence from real users. Say so in Sources and in Limitations.
- **Insights whose `state` is `shipped`, `superseded` or `dropped`** are hidden by default in Insights. Turn on "Show closed items" to see them again.
- **Sharing:** send the `index.html` file (rename it so it is easy to recognise, for example `onboarding-redesign-report.html`), not the whole folder.

---

# Update the hub

This part is for the person who keeps the hub.

## Folder structure

```
(the root folder of the project)
├── README.md              Overview: the project card, and the source of the Overview page in the report
├── context/               background: product, users, rules, design system
├── stages/                stage pages built from work/ and insights/
│   └── README.md          the Pages table: each row is a page, in the order of the report
├── work/                  everything made: working files, wireframes, prototype, personas...
│   ├── README.md          how to add documents, images, video, PDFs
│   ├── sources/           research data (anonymised/ and _raw-private/)
│   └── prototype/
├── insights/
│   ├── I1.md, I2.md ...   one file per insight, all in the same shape
│   ├── _templates/        the empty insight template
│   ├── project-log.md     the decision log
│   └── traceability.base  tables, used when opened in Obsidian
├── standards/             gates, principle checks, severity levels, and the project log
└── _personal/             private notes
```

The shared skills (step cards, templates, examples) live in `skills/`, the scripts in `toolkit/tools/`, the guides in `toolkit/guides/`. All three sit **outside the project**, in `toolkit/` at the workspace root, not inside each project.

The decision log is at `insights/project-log.md`, and the principles (P1 to P10) are at `standards/principle-checks.md`.

## The principle: each fact is written in one place

**Each item is its own file, and that file is the single source.** Every summary table in the hub (alignment, warnings, the item lists, the gate status, the tables on the stage pages) is built by `build-report.py` from the item files, `gates.md` and the files in `work/`. You do not fill them in by hand and you do not copy an item to another place. To change a decision, edit that decision's file, then ask the AI to update the tables.

| You write | The report builds (do not edit by hand) |
|---|---|
| Item files (`O*.md`, `H*.md`, `M*.md`, `D*.md`, `E*.md`, `F*.md`) | The alignment table, Warnings and the item lists |
| Working files in `work/` (scope, problem brief, options, findings, learning...) | The stage pages in the Stages section |
| The status of each check in `standards/gates.md` | The Gates table and the gate row of each stage |
| Your verdicts in `work/alignment.md` | The Outcomes table on the Learning page |

## Create an insight

1. Run `python3 ../../toolkit/tools/new-item.py --title "..." --links I1,I6 --severity 2 --source "..."`, or copy `insights/_templates/_template-insight.md` to `insights/I<next number>.md`.
2. A code is unique across the whole project (`I4`, `I5`...).
3. Fill in the six sections and the information at the top of the file.

The block at the top of the file (between the two `---` lines) holds the **links between insights**:

| Property | What it holds |
|---|---|
| `title` | One sentence: what we learned |
| `area` | A topic, free text |
| `severity` | 0 to 4, or empty if not rated yet |
| `resolution` | `open`, `fixed`, `accepted` or `deferred`; it matters when severity is 3 or 4 |
| `links` | The insights it relates to, for example `"[[I6]]"` |
| `principles` | Design principles, for example `"P1"` |
| `aliases` | Old codes, so older notes still find it |

```
---
type: "insight"
title: "Add a progress bar to the checklist"
severity: 2
resolution: "open"
links:
  - "[[I6]]"
principles:
  - "P1"
---
```

Rules:

1. **Write each link as `"[[I6]]"`**, with quotes and two pairs of square brackets.
2. **If there is none, write `[]`.** Do not delete the line.
3. **In Obsidian you do not need to type it by hand:** click the field, type `[[`, choose the file.
4. A link is written at one end only. The report shows the other end under "Linked from".

## Topic and state (optional)

When the hub has many items, these two help you filter. They work for every item type:

| Information | Values | What it does |
|---|---|---|
| `area` | a word of your own, for example `onboarding`, `pricing` | Filters by topic in Insights. An item with no `area` always shows, even when you filter |
| `state` | `active` (default), `proposed`, `accepted`, `shipped`, `superseded`, `dropped` | `shipped`, `superseded`, `dropped` are hidden by default in Insights and no longer create warnings. `proposed` and `accepted` are for decisions: proposed, then accepted |

## Documents (artifacts)

An item says **what was decided and why**. A document is **the thing that was made** behind the decisions: a competitor analysis, a persona, survey results, a user flow, a prototype, a test report. Each document has its own page in the Work section and links to the items it supports.

How to add a document is in `work/README.md`. A document points back at the original working file instead of copying the content, so a fact lives in one place only.

## Add images, video, PDFs

Drop images, videos or PDFs into a folder in `work/`, or insert an image in the middle of a page with `![description](path)`. The report recognises the format by itself; details and warnings are in `work/README.md`, and the AI steps are in `../../skills/add-media/SKILL.md`.

## Each time you update

1. Create or edit the item files of the stage you are working on.
2. Write the narrative part on the stage page, from the checked version. Do not put the AI's draft on the hub.
3. Update the status in `gates.md`.
4. Ask the AI tool to update the hub (see below) to rebuild the tables and warnings.
5. Read the warnings, decide each one, and write the verdict in `alignment.md`.
6. Add a line to `insights/project-log.md`.
7. Rebuild `index.html` so others see the new version.

## Ask the AI to review the hub

Save a checkpoint first (commit in GitHub Desktop, or copy the folder into a `-backup` copy), then tell the AI tool:

> Run `../../skills/refresh-hub/SKILL.md` (review where items are not linked or are missing).

This step only returns the list of problems found; it writes to no file. After it runs, check a few lines of the table against the item files to be sure the AI did not infer a wrong relationship.

To rebuild `index.html`, ask the AI tool to run `python3 ../../toolkit/tools/build-report.py`. To see changes as soon as you save a file, run `python3 ../../toolkit/tools/serve-hub.py` (details in `../../skills/build-report/SKILL.md`).

## Other properties

Optional properties on an insight: `owner`, `decided_on` and `state` for a decision, and any measured numbers (`target`, `result`, `measured_on`, `verdict`) you want to keep. The report shows them in the properties table of the card.

## What the report checks by itself

The report does not only display, it also cross-checks the parts against each other:

- **Gates:** for the checks the data can answer (1b, 2a, 2d, 4b), the "Automatic check" column on the Gates page shows whether the current data meets them. The status you set stays yours.
- **Severity:** an unresolved severity 4 blocks handoff, an unresolved severity 3 needs a decision.
- **Sources and links:** an insight with no source, or with no link to another insight, is flagged.
- **Project log:** the codes mentioned in the Items column must exist. Codes become links.

## Gates

The four gates and the checks 1a to 4d are in [`gates.md`](../standards/gates.md). For each check, set the status to `open`, `passed` or `failed`. **Do not rename a check, only change its status.** A gate is `passed` when all its checks are `passed`, `failed` when any check is `failed`, otherwise `open`.

## Common mistakes

| Mistake | How to fix it |
|---|---|
| Editing an automatic table by hand | The next update overwrites it. Edit the item file, then ask the AI to update again |
| Copying an item into a stage page or a working file | Link to the item file, do not copy the content |
| Two insights share one code | Change one to a new code, and rename its file too |
| A code in a file does not match the file name | Change it to match |
| A link points at a file that does not exist | Create the missing item file, or fix the code |
| A link written at both ends | Keep it at one end, delete the other |
| An insight with `links: []` | Link it to the insight it supports or depends on, or cut it. Record it in the verdict in `alignment.md` |
| `[[ ]]` links cannot be clicked on GitHub | As designed: only Obsidian turns them into links. Use the `index.html` report to share |

## Notes

- The hub is private by default. How to let others see it is in `toolkit/guides/02-github-sharing-and-obsidian.md` at the workspace root.
- P1 to P10 are Nielsen's 10 usability heuristics. Add your organisation's own principles from P11 on in `standards/principle-checks.md`.
- The hub works with any tool that can open a whole folder: an AI coding tool, VS Code or Obsidian. Obsidian adds Graph view and Backlinks (see `toolkit/guides/02-github-sharing-and-obsidian.md`).
