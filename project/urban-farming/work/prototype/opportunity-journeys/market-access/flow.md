# Market Access flow

## Question
Can a farmer offer this week's harvest in one more place without running a webshop?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Market Access opportunity in the opportunity map. The farmer flow in `docs/user-flow.md`, and the insight on reaching more buyers. Some interviewed farmers do not want to grow, so this journey is not for every farm. The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app and sees an offer to sell in one more place | No offer yet: shows the idea |
| `channels.html` | Compares places by time and fee | None: three places are always shown |
| `offer.html` | Enters amount and price, and sees what is left | Amount or price missing or 0: named under the field. Fee higher than the sales: says so, sending is still allowed |
| `sent.html` | Checks what was offered, and where | Opened with no offer: goes to the offer |

## Branches
- The journey starts and ends on Home. Only the Home tab works here.
- What the farmer keeps assumes that everything is sold; the screen says so.
- Any screen opened with `?demo` starts from sample choices, so the process map and the step list can open it directly.
