# Change quantity or remove an item

**When:** the person is on Your cart.
**Use:** `Stepper` on each item; a separate remove action.
**Because:** quantity changes are small and frequent; removing is not the same as counting down.
**Not for:** choosing what goes in a subscription bag.

## States

| From | Event | To |
|---|---|---|
| Quantity 1 | minus | Nothing; minus is disabled |
| Any | plus or minus | Quantity and subtotal update at once |
| Any | remove | Item gone, with a way to undo `[to confirm]` |
| Last item | remove | Empty cart: no way into Check out |

## Must hold
- Quantity is 1 to 99 `[to confirm]` and is saved in the prototype's `data/data.js`.

## Unknown
- Stock limits.
