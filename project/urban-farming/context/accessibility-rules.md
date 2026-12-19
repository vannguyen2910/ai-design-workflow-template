# Accessibility rules

*The accessibility checklist for this project, used as criteria for the UX audit. The baseline is WCAG 2.2 AA (many laws currently require WCAG 2.1 AA; 2.2 AA includes that level). If your company already has a checklist or standard, edit this file to match and add your own rules at the end. Each row has an ID starting at P30. P1 to P10 are the heuristics and P11 to P29 are for your own design and business principles in [`principle-checks.md`](../standards/principle-checks.md), so every finding in the audit report points back to one criterion.*

## How to use

1. Give the AI this file together with the prototype (HTML is best, because the AI can read the structure, not only look at a picture).
2. The AI answers every row with one of four states: **pass**, **fail**, **unknown** (not enough information to decide), **needs a person** (only a keyboard, a screen reader or real users can check it).
3. The **Who can check** column tells you how far to trust the AI on each row. For rows marked *Person*, the AI answers "needs a person" and you check it yourself.
4. Each fail becomes a finding in the audit report, with the ID (for example P33) as the criterion violated.

**Who can check:** *Tool* = an automated checker run on the HTML (axe, Lighthouse and similar). *AI* = the AI reads the code or screenshot against the question, and you verify the fails. *Person* = only a person can check it.

## Checklist

| ID | Check (yes/no question) | WCAG | Level | Who can check |
|---|---|---|---|---|
| P30 | Does text have a contrast of at least 4.5:1 against its background (3:1 for large text)? | 1.4.3 | AA | Tool, AI |
| P31 | Do input borders, icons and component states have a contrast of at least 3:1? | 1.4.11 | AA | Tool, AI |
| P32 | Can every action be done with a keyboard, with no place where focus gets trapped? | 2.1.1, 2.1.2 | A | Person |
| P33 | Is focus always visible and never hidden behind another element? | 2.4.7, 2.4.11 | AA | AI, Person |
| P34 | Are touch targets for buttons and links at least 24 x 24 px (preferably 44 x 44 px)? | 2.5.8 | AA | Tool, AI |
| P35 | Does every input have a visible label and a name a screen reader can read? | 1.3.1, 3.3.2, 4.1.2 | A | Tool, AI |
| P36 | Do error messages say what went wrong, where, and how to fix it? | 3.3.1, 3.3.3 | A, AA | AI, Person |
| P37 | Is meaning never carried by colour alone (for example an error shown only in red)? | 1.4.1 | A | AI, Person |
| P38 | Do images that carry meaning have a text alternative that matches their content? | 1.1.1 | A | Tool (missing), Person (right or wrong) |
| P39 | Are headings and landmarks structured sensibly, with only one `h1` per page? | 1.3.1, 2.4.6 | A, AA | Tool, AI |
| P40 | Does the page have a title and a declared language? | 2.4.2, 3.1.1 | A | Tool |
| P41 | Can you zoom to 200% and 400% without losing content or scrolling in two directions? | 1.4.4, 1.4.10 | AA | Person |
| P42 | Are status messages (order placed, error) announced by a screen reader? | 4.1.3 | AA | Person |
| P43 | Does focus order follow reading order, and does focus move to the right place when the screen changes? | 2.4.3, 3.2.2 | A | Person |
| P44 | Are navigation and help in the same place on every screen? | 3.2.3, 3.2.6 | AA, A | AI |
| P45 | Does the flow ask people to re-enter information, or to sign in by remembering or retyping a code? | 3.3.7, 3.3.8 | A, AA | AI, Person |
| P46 | Is there a time limit (for example an expiring session) that people cannot extend? | 2.2.1 | A | AI, Person |

## Rules specific to my company

*Add from P47, in the same format. For example: requirements from your company's ACR/VPAT, industry regulation (healthcare, finance), or an internal standard stricter than WCAG.*

| ID | Check (yes/no question) | Source of the rule | Who can check |
|---|---|---|---|
| P47 | | | |

## Limits

- This checklist was written from WCAG 2.2 and has not been re-checked against the original; verify the criterion numbers and the A, AA, AAA levels before using it for any conformance claim.
- It is a baseline for an early audit, not a conformance report. A conformance report (ACR/VPAT) needs a full audit, with assistive technology and a human reviewer.
- "Who can check" is an estimate based on how current tools work, not measured on your prototype.
