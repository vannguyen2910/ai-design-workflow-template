# Bags, account and subscription

**When:** a buyer fills named bags from the catalog, buys the weekly bag, and later looks for the order or changes the weekly plan.
**Use:** `Browse` for Explore, bags and order history; `Form` for product, bag and the weekly bag; `Summary` for home, account, order detail and subscription.
**Because:** every bag and the weekly bag end in one cart, so the cart and the checkout stay as they were; the account only reads what was placed.
**Not for:** paying (see payment-and-place-order) or choosing a pick up (see delivery-choice).

## States

| Where | Event | Result |
|---|---|---|
| Signup | Empty name, email without @ or password under 8 characters | A message under each bad field, focus on the first, what was typed stays |
| Home | Start weekly bag | The weekly bag (plan weekly) is in the cart and checkout opens |
| Home | Subscriber | Next delivery replaces the offer; paused says Paused |
| Explore | Search or group matches nothing | "No product matches" and Clear search |
| Product | Add to bag | "Added to <bag>."; the same product, unit and bag merges into one line |
| Product | New bag without a name, or a name already used | Message, focus on the name field |
| Product / Bag | Unknown product or bag | "Product not found" or "This bag no longer exists." and a way back |
| Bags | No bag | "You don't have a bag yet." and Browse Explore |
| Bag | Rename to empty or to another bag's name | Message, focus on the name |
| Bag | Remove bag | Asks first, with the number of items and their price; Keep bag or Esc changes nothing, Remove bag takes its items out of the cart and goes back to the bags |
| Details | Add to cart | Size, quantity, plan and ticked extras become cart lines; one weekly bag at a time |
| Orders | No order | "No orders yet." and Browse Explore |
| Order | Opened from the history | Pick up: the code comes first, as on Order placed. Delivery: no code |
| Subscription | No placed weekly bag | "No active subscription" and this week's bag |
| Subscription | Pause, Resume | Status changes at once |
| Subscription | Cancel | Asks first, with the size and the price per week; Keep subscription or Esc changes nothing, Cancel subscription ends it and says "Subscription cancelled." |

## Must hold
- A cart line keeps the bag it was added to; the checkout never needs to know about bags.
- A subscription exists only after an order with a weekly bag is placed.
- Bag, product and order are named in the address (`?b=`, `?p=`, `?o=`); a missing one is explained, not blank.

## Unknown
- Real prices per unit and real weights (a piece is an eighth of a kilo here) `[to confirm]`.
