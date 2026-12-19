# Food Deliver App: Context Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework `project/food-deliver-app/context/` so that every file helps decide something about the product, and background about the assignment is kept apart from background about the product.

**Architecture:** Keep the existing files and the "AI reads all context files first" rule. Add one short file for assignment constraints, restructure `product-and-users.md` around the decisions it serves, turn `open-questions.md` into a decision list, and trim or mark the rest. Nothing is invented: unknowns stay empty and marked, and the owner answers every open point.

**Tech Stack:** Markdown only; `toolkit/tools/build-report.py` and `toolkit/tools/check-toolkit.py` to check.

**Spec:** The owner's request (2026-12-17): "review the Context of my project, keep the context that matters for the product and helps make decisions." Rules: `project/food-deliver-app/AGENTS.md`, `rules/ai-rules.md`.

## Global Constraints

- Work only in `project/food-deliver-app/` (private original). Do not touch `food-deliver-app-public/`, `_personal/`, `work/sources/_raw-private/`.
- Never invent a figure, quote, user fact or date. Unknowns stay empty, marked *to confirm*.
- Assumptions stay labelled *assumed*; findings only come from the owner's own data.
- Plain body text: no item codes, no file paths, no skill names in the body of context files.
- Answer and write in the owner's language where the file is already in that language (the context files are English; keep them English).
- Rebuild the report after every change: `cd project/food-deliver-app && python3 ../../toolkit/tools/build-report.py`.
- Do not commit or publish unless the owner says "Lưu lại" / "Lưu và đăng lên".

## What the review found (the reason for each task)

| # | Finding | Fix in |
|---|---|---|
| 1 | Two dates disagree: open questions say submission about 15 Feb 2027; the course brief says 31.01.2028. The project card says Alternative C is chosen, open questions ask whether C is "still open". | Task 1 |
| 2 | Three questions say "decide by 6 Dec 2026". Today is 17 Dec 2026, so they are overdue. | Task 1 |
| 3 | `open-questions.md` mixes assignment admin (dates, source age) with questions that change product decisions (payment methods, loyalty, participants). | Task 1 |
| 4 | `product-and-users.md` says what the product is but not which decision the project serves, what is in and out of scope, or how success will be measured. Business question lives only in the README, marked draft. | Task 2 |
| 5 | The 88-line course brief sits in `context/learning/` and is read in full by every step. The requirements that matter (three functions, method list, grading weights, length, AI declaration) are not summarised anywhere. | Task 3 |
| 6 | `market-vietnam-vs-global.md`: every figure is *to confirm*; several are mixed measures. It does not say which decision each figure supports. | Task 4 |
| 7 | `glossary.md` and `design-system-notes.md` are empty templates; `design-system-notes.md` is for a prototype that Alternative C does not require. `accessibility-rules.md` is a generic baseline. | Task 5 |
| 8 | The context index does not list market, source rules or learning. | Task 6 |

## Review Focus

- A figure in the market file that is quoted in a decision while still *to confirm*: it must stay visibly unconfirmed.
- An assumption (users aged 18 to 50, success ideas) read by the AI as a finding: label must survive the restructure.
- Two sources of truth for the same fact (deadline, chosen alternative, business question): keep one, link the other.
- Personal data in context (account, address, phone, payment details, screenshots with names): none may be added; data rules stay as the guard.
- The public copy (`food-deliver-app-public`) drifting from the original: do not sync it in this plan; flag it in the final report.

---

### Task 1: Settle conflicts and turn open questions into a decision list

**Files:**
- Modify: `project/food-deliver-app/context/open-questions.md`
- Read only: `project/food-deliver-app/work/submission-timeline.md`, `work/research-plan.md`

**Interfaces:**
- Produces: a table with columns `Question | Decision it blocks | Who answers | Deadline | Status`; assignment-admin rows move to the assignment summary (Task 3).

- [ ] **Step 1: Ask the owner three things, one at a time:** the real submission date; whether Alternative C is final; the new deadline for the three overdue questions (participants and recruiting, cost of real orders, second evaluator). Record the answers verbatim.
- [ ] **Step 2: Rewrite `open-questions.md`** with the table above. Keep the five product-level questions (loyalty and new restaurants today, payment methods and step count, participants, cost of real orders, second evaluator). Move the date and source-age questions out; write the owner's answers in the Status column.
- [ ] **Step 3: Verify** with `grep -n "6 Dec 2026" project/food-deliver-app/context/open-questions.md`. Expected: no match, or a new date the owner gave.

### Task 2: Restructure `product-and-users.md` around decisions

**Files:**
- Modify: `project/food-deliver-app/context/product-and-users.md`

**Interfaces:**
- Produces: sections in this order: The product; The decision this project serves; Scope (in and out); The users and their situations; Where it stands; What success might look like (with how each would be checked); What I do not know.

- [ ] **Step 1: Add "The decision this project serves"** with the business question from the README (still marked *draft: to confirm*) and one sentence on what the owner will decide or recommend at the end. If the owner has not said, leave it empty and marked.
- [ ] **Step 2: Add "Scope"**: in = finding and ordering, checking out and paying, tracking the order; out = everything else in the Grab ecosystem, restaurant side, driver side. Add the fixed conditions: Vietnam, iPhone, English interface, app version, one platform only.
- [ ] **Step 3: Rewrite users** as situations (dinner at home, late night, busy at work), each labelled *assumed*. Keep the age range as the owner's working assumption.
- [ ] **Step 4: Give each success idea a check**: what the owner will look at in the walk-through or test to say it is met. Leave a check empty if the owner cannot name one.
- [ ] **Step 5: Verify** with `grep -c "assumed" project/food-deliver-app/context/product-and-users.md`. Expected: at least 2 (users and success), proving the labels survived.

### Task 3: Replace the long brief with a short assignment summary

**Files:**
- Create: `project/food-deliver-app/context/assignment-constraints.md`
- Modify: `project/food-deliver-app/context/source-rules.md` (link only, no rule change)

**Interfaces:**
- Consumes: `context/learning/User Experience Design - Principles  Methods_MHAR.md` (read, not edited).
- Produces: a half-page summary: chosen alternative and what it requires (three functions as user flows, task analysis, user journey, an evaluation method); app criteria; length (55,000 to 60,000 characters, 20 pages); grading weights (15, 20, 20, 20, 15, 10); AI declaration sheet; submission date from Task 1.

- [ ] **Step 1: Write the summary** from the brief, copying numbers exactly. No interpretation added.
- [ ] **Step 2: Tell the AI in the context index (Task 6) to read this file and not the full brief** unless a step asks for it.
- [ ] **Step 3: Verify** the numbers: `grep -n "55,000\|20 pages\|100 MB" project/food-deliver-app/context/assignment-constraints.md`. Expected: the same figures as in the brief.

### Task 4: Make the market file decision-oriented

**Files:**
- Modify: `project/food-deliver-app/context/market-vietnam-vs-global.md`

**Interfaces:**
- Produces: the same two tables plus a column `Helps decide`.

- [ ] **Step 1: Add the column** and fill it only where a figure clearly supports a product decision (for example cash use supports the payment-flow focus; Grab's share supports "large provider"). Leave it empty otherwise.
- [ ] **Step 2: Shorten the global table** to one line: estimates differ too much to use; the project does not need them. Keep the sources as links.
- [ ] **Step 3: Keep every *To confirm* status.** Do not open sources or change figures; offer the owner the check as a separate step.
- [ ] **Step 4: Verify** `grep -c "To confirm" project/food-deliver-app/context/market-vietnam-vs-global.md`. Expected: not lower than before the edit (5 or more).

### Task 5: Decide what to do with the empty files

**Files:**
- Modify: `project/food-deliver-app/context/glossary.md`, `design-system-notes.md`, `accessibility-rules.md`

- [ ] **Step 1: Ask the owner** whether to (a) fill the glossary with their three most used terms, and (b) mark the design-system notes as not used because no prototype is required, or delete the file. Do not delete without a yes.
- [ ] **Step 2: Apply the owner's answer.** If marked unused, leave one line at the top saying so and why; keep the template below untouched.
- [ ] **Step 3: In `accessibility-rules.md`**, add one line under "specific to my company": none, individual assignment. Leave the baseline as it is.

### Task 6: Update the index and check

**Files:**
- Modify: `project/food-deliver-app/context/README.md`

- [ ] **Step 1: List every file** in the index table, including market, source rules, assignment constraints, and say which one the AI reads first and which only on request (`learning/`).
- [ ] **Step 2: Rebuild and check:** `cd project/food-deliver-app && python3 ../../toolkit/tools/build-report.py` then, from the workspace root, `python3 toolkit/tools/check-toolkit.py`. Expected: no new warnings; report any that appear.
- [ ] **Step 3: Report to the owner:** files changed, answers recorded, what stays *to confirm*, and that the public copy was not updated.
- [ ] **Step 4: Save only if asked** ("Lưu lại"): follow Save and publish in the project's AGENTS file.
