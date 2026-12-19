# Pay and place the order

**When:** the person confirms the order from Check out.
**Use:** radio list for payment method; card fields only for card.
**Because:** an order must not be placed with missing details.
**Not for:** saving a card for subscriptions.

## States

| From | Event | To |
|---|---|---|
| Check out | opens | Shows the chosen payment method and the final total |
| Payment | method is card, a field is empty or wrong | Stay; error under each field |
| Payment | valid card, PayPal or bank | One order saved, cart emptied, Order placed |
| Payment | Complete tapped twice | Still one order |
| Order placed | Back | Home, not Payment `[to confirm]` |

## Must hold
- The button that places the order shows the amount: "Pay €23,90". `[to confirm]`
- There is no cash option: card, PayPal or bank only (owner, 19 Dec 2026).
- The method shown on Check out is the one selected on Payment.
- Card fields in the prototype take test values only.

## Unknown
- Payment failure, PayPal and bank confirmation steps.
