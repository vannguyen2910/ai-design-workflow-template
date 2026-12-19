# Checkout trial: Cart to Payment

Interaction patterns for one flow. The original prototype is in `../archive/`, unchanged.

Cart → Check out → (Delivery type) → Payment → Order placed

| Pattern | Covers |
|---|---|
| [order-state](order-state.md) | What every screen reads: items, delivery, date, total |
| [delivery-choice](delivery-choice.md) | Pick up or delivery |
| [payment-and-place-order](payment-and-place-order.md) | Paying and confirming |

## Found in the current prototype (read from its code)

1. The delivery fee (€3,90) is never added to any total.
2. Three dates: Check out shows 19 July, Delivery type starts at 20/07, the order always says 20 July.
3. Stall, address, date and time are forgotten when you leave Delivery type.
4. Order placed shows a pick up code and market stall even for delivery.
5. Complete places an order with empty card fields.
6. Check out says "Pay by cash"; Payment has no cash option and starts on card.
7. Back from Order placed returns to Payment with an empty cart, so a €0 order can be placed.

`[to confirm]` marks a decision proposed here that nobody has made yet.

## Wider than checkout

| Pattern | Covers |
|---|---|
| [cart-editing](cart-editing.md) | Quantity and remove |
| [browse-and-search](browse-and-search.md) | Finding things |
| [feedback](feedback.md) | Loading, empty, error |
| [navigation](navigation.md) | Tabs and back |

Find fresh food (second prototype): Welcome → Your profile → Farms near you → Farm profile → Favourites

| Pattern | Covers |
|---|---|
| [find-and-save-farm](find-and-save-farm.md) | Profile, filtered farm list, saving a farm |
| [bags-and-subscription](bags-and-subscription.md) | Catalog, named bags, the weekly bag, account, order history, subscription |

