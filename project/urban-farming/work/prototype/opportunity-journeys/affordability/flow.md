# Affordability flow

## Question
Can a person fill a basket of local food without going over their weekly budget?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Affordability opportunity in the opportunity map. Flow 1 "Find fresh food near me" in `docs/user-flow.md`. **No research insight is about budgets: this journey rests on an assumption.** The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app and sees an offer to eat local on a budget | No budget yet: shows the offer |
| `budget.html` | Sets what the week may cost | Empty, 0 or not an amount: the message shows the format, the text stays |
| `list.html` | Adds what is in season and watches what is left | Over budget: says by how much, the button is off. Empty list: the button is off |
| `summary.html` | Checks the total, or takes a small box instead | Opened with no list: goes to the list. Small box dearer than the budget: not offered |

## Branches
- The journey starts and ends on Home. Only the Home tab works here.
- 12,50 and 12.50 are both read as an amount.
- The small box replaces the list; it is never added on top of it.
- Any screen opened with `?demo` starts from sample choices, so the process map and the step list can open it directly.
