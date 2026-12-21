# Travel Buddy Problem Statements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** List the project's problem statements in the problem brief, drawn only from the survey and the interview.

**Architecture:** One new section in `work/problem-brief.md`, written in the form the framing step card fixes. The statements come from the insights that rest on the survey and the interview, so every claim can be traced. The opportunity page points to the section; nothing else moves.

**Tech Stack:** Markdown with YAML front matter, `toolkit/tools/build-report.py`.

**Spec:** the owner's answers in this session (below) and `skills/framing/SKILL.md`, step 2 "Draft problem statements".

## Global Constraints

- Where: `project/travel-app/work/problem-brief.md`, a new section `## Problem statements` between "Outcome and success metrics" and "Opportunities (ranked)". Do not create a file.
- Sources: the survey of 13 travellers and the one interview only. Read them through the insights that cite them (I1 to I5, I40, I41) and the interview synthesis. Do not use the test findings (I22 to I34) or the simulated test: they are usability problems of the prototype, not problems of the product.
- Form, verbatim from the framing card: "[Users] struggle with [what] when [situation], which leads to [consequence]." Each statement describes a problem, not a solution, a feature or a screen. No "needs a", "should have", "app", "feature" or "screen".
- After each statement: how strong the evidence is (survey and interview, or survey only, and how many people in words), and which user group or situation it does not cover.
- Say it is a draft for the owner to choose from. Do not write that anything is accepted.
- Body text has no item codes (I1, I22), no "(n=13)", no file paths, no skill names. Say "a survey of 13 travellers and one interview". Codes go in front matter `supports`.
- Never read `_personal/` or `work/sources/_raw-private/`. Do not edit anything under `toolkit/`.
- Commit only when the owner says "Lưu lại".

## Review Focus

- A statement contains a solution or a feature in disguise. Pinned in Task 1 (check 3).
- A number in the evidence line is not in the insight it comes from. Pinned in Task 1 (check 5).
- A problem rests on one interview or on the survey alone but reads as settled. Pinned in Task 1 (check 4).
- Two statements are the same problem reworded. Pinned in Task 1 (check 6).
- The barrier to trying the app is written as a traveller problem. Pinned in Task 1 (check 7).

---

## The statements (decided; Task 1 writes them)

| Problem | Users | Struggle with | When | Leads to | Evidence |
|---|---|---|---|---|---|
| Planning is scattered | Travellers who plan a trip | Holding a plan together | Their finds sit in 8 to 10 tools and a third of the plan changes on the spot | Copying by hand, and a plan that falls apart once they change their mind | Survey and interview |
| Honest local tips are hard to tell apart | Travellers who look for places off the usual list | Telling which tip is honest | They choose a place from scores and reviews by strangers | Disappointment at highly rated places | Survey and interview |
| A trip record needs effort | Travellers who want to remember a trip | Keeping a record | Writing takes effort at the moment | Forgetting place names and what made a place good | Survey and interview |
| Nobody to ask | Travellers open to local advice | Knowing whom to ask | They want local knowledge but cannot see who a person is | Falling back on guidebooks and friends | Survey and interview, thin |

Not a statement: the barrier to trying the app (price, privacy, friends). It is a problem of getting adopted, not of the traveller, so it stays in the opportunities.

---

### Task 1: Write the problem statements section

**Files:**
- Modify: `project/travel-app/work/problem-brief.md` (new section; front matter `supports`, `summary`)

**Interfaces:**
- Consumes: the evidence text of the insights I1 to I5, I40 and I41, and the interview synthesis.
- Produces: four statements in the fixed form, each with "Evidence:" and "Does not cover:" lines, which Task 2 points to.

- [ ] **Step 1: Write the failing check.** Save as `/tmp/ps_check.py` (throwaway). Assert: (1) the heading `## Problem statements` exists once, after the Outcome section and before Opportunities; (2) it holds four statements matching `struggle with .+ when .+, which leads to`; (3) no statement contains `needs a`, `should have`, `app`, `feature` or `screen`; (4) each statement is followed by an `Evidence:` line that names "survey" or "interview" and a `Does not cover:` line; the one resting on survey and interview alone-thin carries the word "thin" or "one interview"; (5) every figure in an `Evidence:` line (such as 8 to 10, 9 of 13, 12 of 13) appears in the evidence text of the insights; (6) no two statements share the same "leads to" clause; (7) no statement is about price, privacy or friends; (8) the section has no match for `\bI\d+\b`, `n\s*=\s*\d`, `\.md`, `\.html`; (9) front matter `supports` lists I1, I2, I3, I4, I40, I41.
- [ ] **Step 2: Run it and confirm it fails.** `python3 /tmp/ps_check.py` → FAIL on check 1.
- [ ] **Step 3: Write the section** from the table above, in the owner's project voice, one statement per paragraph with its two lines under it, and a closing line: these are drafts to choose from, and the owner picks. Set `supports` and add problem statements to `summary`.
- [ ] **Step 4: Run the check and confirm it passes.** `python3 /tmp/ps_check.py` → PASS.

### Task 2: Point to it from the opportunity page

**Files:**
- Modify: `project/travel-app/work/opportunity-mapping.md` (Map 2, "Problem statement")

- [ ] **Step 1:** After the one-line problem statement of Map 2, add one sentence: the full list of problem statements, with the evidence behind each, is in the problem brief. No path, no code.
- [ ] **Step 2:** Re-run the forbidden-pattern check of Task 1 (check 8) on this page's body. Expected: no match.

### Task 3: Rebuild and check

- [ ] **Step 1:** From `project/travel-app` run `python3 ../../toolkit/tools/build-report.py`. Expected: 41 insights, no new warning about the problem brief or the opportunity page.
- [ ] **Step 2:** Open the Define page of the report in the browser pane. Expected: the section reads in order with the headings of the content-page type scale; close the tab afterwards.
- [ ] **Step 3:** Leave the files uncommitted; the owner says "Lưu lại".

## Self-Review

- **Coverage:** where it goes (Task 1), source limit (Global Constraints, check 3 and 5), form (check 2 and 3), the link from the opportunity page (Task 2), the report (Task 3).
- **Proportion:** three tasks, one throwaway check.
- **Known gaps:** the fourth statement rests on the survey and one interview, so it is marked thin. The statements cover one persona's interview, so the Connector and the Documenter are only represented by the survey.
