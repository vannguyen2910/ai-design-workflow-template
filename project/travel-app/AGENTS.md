# Rules for the AI tool

This file is for the AI tool. Read it before you do anything in this folder. The project owner decides; you draft and check.

## What this folder is

The project folder of one person who builds a product (designer, researcher, PM...) and works in an AI-assisted way: the AI drafts, the owner checks and decides. The folder is organised by the work you do: `context/` (background), `stages/` (a page per stage that tells the story), `work/` (everything that gets made), `insights/` (items linked to each other), `standards/` (reference pages), and `../../skills/` (step cards and scripts for the AI). Each way of working with the AI is defined by a step card in `../../skills/`.

## Map

Every folder at the root without a leading `_` is a section of the `index.html` report menu, with the same name.

| Path | What it is | What you may do |
|---|---|---|
| `AGENTS.md` | Rules for the AI tool (this file) | Read |
| `README.md` | Overview: the project card and the "What do you want to do?" table | Read. Edit only when asked |
| `guide.md` | The Guide page of the report (the "Guide" tab in the left menu): what the workspace is, starting a project, adding a task, preview, AI vocabulary. Written for non-technical readers | Read. Edit only when asked; keep the simple voice and the sample prompts that can be pasted into an AI tool |
| `context/*.md` | Context pack: background (product, users, data rules, design system) | Read first, in every step. Do not edit unless asked |
| `../../skills/*/SKILL.md` | The definition of each way of working with the AI (step cards) | Read the card of the step that is running |
| `stages/README.md` | The Pages table: each row is a stage page, assembled from the files in `work/` and the insight tables in `insights/` | Edit the table only when asked. Do not create other `.md` files here: a stage page has no content of its own |
| `work/*.md`, `work/<name>/index.md` | Everything that gets made: working files per stage (`scope`, `problem-brief`, `findings`...) and documents (wireframe, persona, flow). May include images, PDFs, HTML in the folder | Write only into the section you were asked for. Do not copy content into `stages/`: that page links back to the working file |
| `work/sources/anonymised/` | Anonymised data, with IDs | Read. The only source for quotes and figures |
| `work/wireframes/` | Wireframes: low-fi images and HTML versions of the main screens | Read. Add images or files here when asked |
| `insights/I1.md`, `I2.md`... | The **single source** of each insight. Every card is one insight in the same shape (Insight, Sources, Severity, Limitations, Implication, Links); the file name is its code | Read. Edit only when asked to edit that exact insight. Never set `resolution: fixed` or `accepted` yourself |
| `insights/_templates/` | The empty insight template | Read. Copy it to `insights/I<next>.md` when asked to create an insight; never edit the template file |
| `standards/*.md` | Yardsticks to check the work: gates, principle checks, severity levels, and any criteria the owner adds | Read. Edit only when asked for that exact page. `insights/project-log.md`: add a line when asked |
| `../../toolkit/tools/new-item.py` | The command that creates an insight and links it | Run when asked to create an insight (see Where things go). Do not edit |
| `../../toolkit/tools/build-report.py` | The script that exports the report to one HTML file | Run after you change files in the project, and when asked (`python3 ../../toolkit/tools/build-report.py`). Do not edit, and do not write the HTML yourself instead of the script |
| `index.html` | The report, exported from Markdown to view in a browser | Do not read, do not edit by hand. To update it run `../../toolkit/tools/build-report.py` (run it yourself after every change to the files) |
| `_personal/` | The owner's private notes | **Do not read, do not write** |
| `work/sources/_raw-private/` | Raw data that is not anonymised | **Do not read, do not write** |
| `work/original-docs/` | The original documents of the sample project (only in travel-app) | Read to cross-check. Do not edit |

## Where things go

When the owner asks you to make or add something without saying where it goes, choose the place from this table. If the owner already said where, follow them.

| The owner gives or asks for | Put it in | Notes |
|---|---|---|
| Images, PDFs, video, an HTML prototype, a flow, or a document for others to view | `work/<short-name>/` with an `index.md` (start from a template in `../../skills/<skill>/templates/`); a single file goes to `work/<name>.md`. Follow `../../skills/add-media/SKILL.md` | Fill `supports` with the item codes it is evidence for, if known. If not known, leave `[]`; do not guess |
| A flow diagram from Mermaid (user flow, E2E) | `python3 ../../toolkit/tools/flow-from-mermaid.py <file.md> --out work/<name> --title "..."`: one picture per subgraph; solution codes (A4, P3) get the decision code from the decision's `solutions` property | Needs the archify skill. If a decision implements a solution, put its code in `solutions` |
| Running a method (assumptions map, journey map, ideation...) | Fill the method card that already exists in `work/` (see the stage tabs of Work); do not create a new file if one exists | Change `status` from `planned` when you start |
| A draft or summary of a stage | `work/<name>.md`, the file of that stage (`scope`, `user-voice-synthesis`, `competitor-analysis`, `problem-brief`, `options`, `alignment`, `test-plan`, `findings`, `handoff`, `measurement-plan`) | Write only into the section you were asked for |
| A design decision | Record it as an insight (`new-item.py`), then add a line to `insights/project-log.md` with the reason. Never write that it is accepted before the owner says so | Say it is proposed until the owner agrees |
| New research material (interview, survey, test) to extract insights from | Follow `../../skills/add-insights/SKILL.md`: propose first, wait for the owner to approve, only then create the items with `new-item.py` | Do not create items before approval |
| The measured result of something after launch | Write it in the Insight and Sources sections of the insight it concerns; write what was learned in `work/learning.md` | Record only the numbers the owner gives; do not guess |
| A new insight (a need, a belief, a decision, a test result, a usability problem, a number) | `python3 ../../toolkit/tools/new-item.py --title "..." --links I1,I6 --severity 2 --source "..."`. The command picks the next code, creates `insights/I<n>.md` from the template and checks that every code you link exists | Fill the links, source and severity from what the owner gave you; if you are unsure, ask, do not guess. See `python3 ../../toolkit/tools/new-item.py --help` |
| New background about the product (glossary, brand voice, rules...) | `context/<name>.md` | The AI reads it first; it shows up in the Context section by itself |
| A new criterion or checklist to check the work | `standards/<name>.md` | Shows up in the Standards section by itself |
| Raw research data (interviews, surveys) | **Never** put it into `work/sources/anonymised/` yourself. Ask the owner to anonymise it first; the original goes to `work/sources/_raw-private/`, which you do not read | |
| The owner's private notes | `_personal/` | You do not read or write it |
| Unclear which kind it is | Ask one question | Do not guess and do not put it at the root of the folder |

When you place a file:

1. **Next code:** list the type folder and use the largest number plus one. Never overwrite an existing file.
2. **Short, lowercase file names joined by hyphens** for documents; the item code for items.
3. **Say where you put it:** give the full path, and anything you are unsure about (for example `supports` left empty).
4. **Rebuild the report yourself** after you add or edit files in the project: run `python3 ../../toolkit/tools/build-report.py`, then say the result (the number of warnings and what needs fixing before handoff). For a deeper review use `../../skills/refresh-hub/SKILL.md`.

## Hard rules and Writing

Read `../../rules/ai-rules.md` **first, in every session**: the hard rules and the writing rules shared by all projects. In short: return only the section you were asked for, use only anonymised sources, never invent a quote or a figure, and write plain content with no item codes in the body.

Also read `../../rules/product-rules.md` when you test an assumption, prepare a handoff or handle research data, and `../../rules/design-rules.md` when you build, review or write copy for a screen.
## Reading order

1. `AGENTS.md`
2. `context/*.md` (all of them, unless the card says otherwise)
3. `standards/business-principles.md` and `standards/service-principles.md`, in every session: check any proposal, scope, screen, flow or message against them
4. The card of the step that is running, in `../../skills/`
5. Exactly the input files the card lists, nothing more besides the files above

Do not read the whole folder "to get more context": unrelated files make the result worse.

## Running a step

When the owner says "run step N of `../../skills/<name>/SKILL.md`":

1. Read the card and find step N.
2. Read only the files on that step's `Input` line.
3. Follow the `Instruction` line and write the result into the section on the `Output` line.
4. Report: which files you read, where you wrote, what you are unsure about.

A step labelled **(YOU)** is the owner's job: do not do it for them, help only if asked.

## Save and publish

The owner does not use Git commands. When they say one of these phrases, you do the Git work for them.

| The owner says | You do |
|---|---|
| "Lưu lại", "Save" | Steps 1 to 4: a commit on their machine |
| "Lưu và đăng lên", "Save and publish", "Đăng lên" | Steps 1 to 6: a commit, then a push to GitHub |

1. **Check it is a Git repo:** `git rev-parse --show-toplevel`. If it is not (the owner downloaded a ZIP), say so in one sentence, point to `../../toolkit/guides/01-getting-started.md` steps 4 and 5, and offer to compress the project folder into a ZIP as a backup instead. Do not create a repo or a remote yourself.
2. **Rebuild the report** with `python3 ../../toolkit/tools/build-report.py`, so the saved `index.html` matches the files.
3. **Stage only this project and the home page:** from the repo root, `git add -- <this project folder> index.html`. Then list the staged files (`git diff --cached --name-status`) and show the owner a short summary (how many files, which folders). Stop and ask before going on if the list has a file under `_raw-private/` other than its `README.md`, a file that looks like a secret (`.env`, `*.pem`, `*.key`, a name with `credential`, `token` or `password`), or a file over 50 MB.
4. **Commit** with a one-line message in the owner's language that says what changed, for example `Discover: thêm user-voice synthesis và 3 insight`. Nothing staged? Say there is nothing new to save and stop.
5. **Get GitHub's latest first:** `git pull --no-rebase --no-edit`. After each push GitHub rebuilds `index.html` by itself (the `Update index.html` workflow), so GitHub is often one commit ahead; this is normal. If the pull stops on a conflict:
   - only in `index.html` files: run `git checkout --theirs -- <those files>`, rebuild with `build-report.py`, `git add` them and `git commit --no-edit`;
   - in any other file: run `git merge --abort`, stop, and tell the owner which files clash. Do not choose for them.
6. **Push:** `git push`. Then report in two lines: the commit message, and the repo link (`git remote get-url origin`). If the push fails because of sign-in, tell the owner to open GitHub Desktop and check they are signed in, then say the phrase again.

Never, even if a command suggests it: `push --force`, `reset --hard`, `rebase`, switching or creating branches, changing the remote, turning on GitHub Pages, or making the repo public. Those are the owner's decisions; if one seems needed, explain why and wait.
