# Find fresh food flow

## Question
Can a new user get from the first launch to a farm they want to save, without asking anyone for help?

## Viewer
Course students. They learn the method and build their own prototype the same way.

## Source
`docs/user-flow.md`, Consumer Flow 1 "Find fresh food near me": from the welcome screen to saving a farm. Step 1 (downloading the app) is not drawn.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `welcome.html` | Reads what the app is for, taps Set up my profile | Nothing to type here |
| `profile.html` | Chooses diet and budget, enters a postcode | Skips: the farms screen shows every farm. Postcode empty or not 5 digits: the field shows why and keeps focus |
| `farms.html` | Sees farms near the postcode, narrows by diet, budget and distance, searches, opens a farm | No farm near the postcode: "More farms coming soon" with Notify me. Filters or search match nothing: say so and offer Clear search |
| `farm.html` | Reads the farm story, harvest schedule and pick up points, taps Save farm | Unknown farm: "Farm not found" with a way back. Pick up point does not fit: go back and keep browsing |
| `favourites.html` | Sees the saved farms and opens one | Nothing saved yet: say so |

## Branches
- Postcode starting with 1 (Berlin) has farms; any other postcode has none yet.
- Filters start from the profile: Vegan diet turns on Vegan, Budget up to €15 turns on Budget.
