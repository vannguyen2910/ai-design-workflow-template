# Routine Fit flow

## Question
Can a person choose a pick up place and time that is already on their usual route?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Routine Fit opportunity in the opportunity map, and Flow 1 "Find fresh food near me" in `docs/user-flow.md`. Behind it are three insights: people do not know where to buy, places and opening hours do not fit the routine, and people shop in person. The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app, sees the offer to pick up on the way; at the end, sees the next pick up in the same place | No pick up yet: shows the offer |
| `routine.html` | Says where and when they already go | Nothing chosen: the message says what is missing, focus moves there |
| `places.html` | Compares the places that fit, hides the ones with a detour | No place fits: offer to change the routine. No place without a detour: offer to show all |
| `place.html` | Checks hours and farms, chooses the day and the place | Unknown place: say so and go back to the places |
| `done.html` | Sees the place, date and time | Opened with no place chosen: goes to the start |

## Branches
- The journey starts and ends on Home. Home and its tab bar come from the full app; only the Home tab works here.
- A place with a detour says how many minutes more it takes, and never claims the person is already there.
- Any screen opened with `?demo` starts from sample choices, so the process map can open it directly.
