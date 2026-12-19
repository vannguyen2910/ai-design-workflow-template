# Find and save a farm

**When:** a new person looks for farms near them and keeps the ones they like.
**Use:** profile `Form`, then the `Browse` template with `Toggle` filters and a map, then a `Summary` farm profile with one Save action.
**Because:** the filters start from the profile, so the first list is already personal; skipping must still show something.
**Not for:** ordering produce (see the checkout prototype).

## States

| From | Event | To |
|---|---|---|
| Profile | Show me farms, postcode is 5 digits | Farms screen; diet and budget turn the matching filters on |
| Profile | Show me farms, postcode empty or not 5 digits | Stay; "Enter a 5-digit postcode." under the field, focus on it |
| Profile | Skip for now | Farms screen with every farm and no filter on |
| Farms | postcode does not start with 1 | "More farms coming soon" and Notify me |
| Farms | Notify me | "We will tell you when a farm opens near you." |
| Farms | filter or search matches nothing | "No farm matches" and Clear search; Clear returns every farm |
| Farm | Save farm | "Saved to favourites." and the button becomes View favourites |
| Farm | unknown farm id | "Farm not found" and Back to farms |
| Favourites | nothing saved | "You have not saved a farm yet." |

## Must hold
- Pressed filters stay visible and can be turned off.
- The postcode and the filters are never typed per screen: they come from `data/data.js`.

## Unknown
- Real distances, opening days and farm photos (the sample uses two images and fixed numbers).
- Whether Notify me asks for an email address `[to confirm]`.
