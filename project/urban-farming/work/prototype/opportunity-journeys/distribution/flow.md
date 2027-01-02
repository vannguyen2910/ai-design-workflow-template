# Distribution flow

## Question
Can a farmer hand over all orders in one stop and see the cost before agreeing?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Distribution opportunity in the opportunity map. The farmer flow in `docs/user-flow.md`, and the insight on delivery time and cost. The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app and sees the orders for Tuesday | No handover yet: shows the orders |
| `orders.html` | Checks the orders for each pick up place | None: sample orders are always there |
| `handover.html` | Compares time and cost, and chooses | Nothing chosen: says what is missing |
| `confirmed.html` | Sees what to prepare, when and where | Opened with no choice: goes to the orders |

## Branches
- The journey starts and ends on Home. Only the Home tab works here.
- Driving to every place is three stops, and the heading says so.
- Any screen opened with `?demo` starts from sample choices, so the process map and the step list can open it directly.
