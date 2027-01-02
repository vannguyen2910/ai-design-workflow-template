# Checkout flow

## Question
Can a buyer go from the For you screen to a placed order, and find that order again in the account, without asking anyone for help?

## Viewer
Course students. They learn the method and build their own prototype the same way.

## Source
`docs/user-flow.md`, Flow 2 "Order and collect my box", and the 17 screens of the original Urban farm checkout prototype (the published artifact). `find.html` is a later draft for Flow 1 "Find fresh food near me"; it is not in Figma. The screens run in the order a new buyer meets them.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| `onboarding.html` | Reads why the app exists, taps Get started or skips | Nothing to type here |
| `signup.html` | Enters name, email and password | Empty or wrong field: the message names it, focus moves to the first one, what was typed stays |
| `home.html` | Sees this week's bag, picks a size and starts a weekly bag, or looks around | A subscriber sees the next delivery instead of the offer |
| `find.html` | Sees where and when farms sell nearby, filters by time, chooses a pick up place | Nothing matches: say so and offer Clear search |
| `explore.html` | Searches and filters the products, opens one | Nothing matches: say so and offer Clear search |
| `activities.html` | Reads farm stories and finds an event | None |
| `product.html` | Chooses unit, quantity and the bag, adds it | New bag without a name; unknown product |
| `details.html` | Chooses size, quantity, plan and extras, adds the bag to the cart | Nothing to get wrong: every choice has a default |
| `bag.html` | Sees the bags, starts a new one, continues to the cart | No bag yet: say so and offer Browse Explore |
| `bag-detail.html` | Renames the bag, changes quantities, removes the bag | Empty or repeated bag name; the bag no longer exists |
| `cart.html` | Sees items and subtotal, taps Check out | Empty cart, as for every new buyer: the screen says so and offers Browse Explore, or Restart demo to begin again |
| `checkout.html` | Checks total, delivery and payment method | Empty cart sends the person back to the cart |
| `delivery.html` | Chooses pick up or delivery, date and time | Delivery without an address, or a date that is not valid |
| `payment.html` | Chooses how to pay and places the order | Card number, expiry or code is wrong: the field shows the error and keeps focus |
| `placed.html` | Sees the order; a pick up code if picking up | No recent order in this tab |
| `account.html` | Sees the account, opens orders or subscriptions, logs out | Not signed up yet: shown as Guest |
| `orders.html` | Sees the placed orders, opens one | No orders yet: say so and offer Browse Explore |
| `order-detail.html` | Reads items, totals, date and place; shows the pick up code if picking up | Unknown order: "Order not found." |
| `subscription.html` | Pauses, resumes or cancels the weekly bag, or swaps its items | No active subscription: say so and offer this week's bag |

## Branches
- Pick up: no delivery fee, a pick up code on Order placed and in the order.
- Delivery: a fee of €3,90 on every total.
- Weekly bag: bought with a weekly plan it becomes the subscription once the order is placed; paused or cancelled from Subscription.
- Individual bags: products are added to a named bag; the cart holds every bag.
