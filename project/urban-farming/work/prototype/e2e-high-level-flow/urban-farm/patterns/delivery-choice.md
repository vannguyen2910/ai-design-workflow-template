# Choose how to get the order

**When:** the person opens Delivery type from Check out.
**Use:** radio list for method, then stall list or address field, then date and time.
**Because:** pick up and delivery need different information.
**Not for:** subscription schedule changes.

## States

| From | Event | To |
|---|---|---|
| Pick up (default) | choose Delivery | Address field shown, fee added to total |
| Delivery | choose Pick up | Stall list shown, fee removed; the typed address is kept |
| Any | Complete, all valid | Check out shows the new values |
| Delivery | Complete, no address | Stay; "Enter a delivery address" under the field |
| Any | Complete, date empty, wrong format or past | Stay; error under the date |
| Any | Back | Check out unchanged `[to confirm]` |

## Must hold
- One default date and time, the same wherever it shows. `[to confirm]` which date.
- Order placed and the order in the history: pick up shows code, stall and "Pick up date"; delivery shows address and "Delivery date", no code.

## Unknown
- Delivery area, opening hours, available time slots, weight limit (the prototype always says 3 kg).
