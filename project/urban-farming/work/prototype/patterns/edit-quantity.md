# Change quantity or remove an item

**When:** the person has a list of items and can change how many of each.
**Use:** `Stepper` on each item; a separate remove action.
**Because:** quantity changes are small and frequent; removing is not the same as counting down.
**Not for:** picking one option from a set.

## States

| From | Event | To |
|---|---|---|
| Quantity at minimum | minus | Nothing; minus is disabled |
| Any | plus or minus | Quantity and total update at once |
| Any | remove | Item gone, with a way to undo `[to confirm]` |
| Last item | remove | Empty message and one next step |

## Must hold
- Removing an item never happens through minus.

## Unknown
- Maximum quantity and stock limits.
