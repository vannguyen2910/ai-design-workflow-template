# One order, read by every screen

**When:** any screen from Cart to Order placed shows money, delivery or date.
**Use:** one shared order object. Screens read it and never type their own values.
**Because:** values written per screen drift apart (README findings 1 to 4).
**Not for:** browsing screens before the cart.

## State

| Field | Set on | Read on |
|---|---|---|
| items, quantity, price | Cart, bags | Cart, Check out, Order placed |
| method (pickup / delivery) | Delivery type | Check out, Order placed |
| stall, or address and note | Delivery type | Check out, Order placed |
| date, time | Delivery type | Check out, Order placed |
| payment method | Payment | Check out, Order placed |

## Must hold
- Total = items + delivery fee. Fee is €3,90 for delivery, €0 for pick up.
- When the fee is not zero, it has its own line.
- Cart shows "Subtotal": the delivery choice is not made yet. `[to confirm]`
- What was confirmed with Complete is kept when you leave and come back.
- A new buyer's cart is empty. Only a `?demo` link fills it with the sample order.
- Empty cart: no way into Check out.
