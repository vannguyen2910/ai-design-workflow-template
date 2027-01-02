# Perceived Value flow

## Question
After looking at one product, can a person say what the higher price pays for?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Perceived Value opportunity in the opportunity map. Flow 1 "Find fresh food near me" in `docs/user-flow.md`, and the insights on freshness, quality and price. No health or CO2 claim: the project has no evidence for them. The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app and sees an invitation to compare | No tasting yet: shows the invitation |
| `products.html` | Looks at how fresh and how near each product is | No match: says so and offers to clear the search |
| `product.html` | Reads what the price pays for | Unknown product: says so and goes back to the products |
| `taste.html` | Chooses a free tasting before buying | None: two tastings are always shown |
| `joined.html` | Sees the date, time and place | Joining another tasting moves the person to that one. Opened with no tasting: goes to the list |

## Branches
- The journey starts and ends on Home. Only the Home tab works here.
- A person who finds the price fair buys without a tasting; buying is not built here.
- Any screen opened with `?demo` starts from sample choices, so the process map and the step list can open it directly.
