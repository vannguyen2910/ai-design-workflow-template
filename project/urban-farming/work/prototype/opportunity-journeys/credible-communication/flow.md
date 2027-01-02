# Credible Communication flow

## Question
Can a farmer publish a profile with a harvest date, and see it as a buyer does?

## Viewer
Stakeholders and course students, after they have seen the full flow.

## Source
The Credible Communication opportunity in the opportunity map. The farmer flow in `docs/user-flow.md`, and the insights on trust and origin. The whole journey, in the app and outside it, is in `process-map.html`.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `home.html` | Opens the app and sees an offer to create a profile | No profile yet: shows the offer |
| `profile.html` | Describes the farm and how it grows | Farm name or growing method empty: named under the field. The story is optional |
| `harvest.html` | Adds what was picked, and when | Future or impossible date: the message shows the format, the text stays |
| `preview.html` | Checks the page as a buyer sees it, then publishes | Opened with something missing: goes to the screen that asks for it |
| `live.html` | Sees that buyers can now read it | Opened before publishing: goes to the preview |

## Branches
- The journey starts and ends on Home. Only the Home tab works here.
- Editing a live profile takes it offline until it is published again.
- What the farmer types is shown as plain text, exactly as typed.
- Any screen opened with `?demo` starts from sample choices, so the process map and the step list can open it directly.
