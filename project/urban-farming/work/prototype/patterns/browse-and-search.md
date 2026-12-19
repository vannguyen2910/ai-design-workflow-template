# Browse and search

**When:** the person is looking for something to buy or join.
**Use:** the `Browse` template: `SearchField`, `Toggle` filters, then results.
**Because:** the person needs to see what is narrowing the list.
**Not for:** the order steps.

## States

| From | Event | To |
|---|---|---|
| All items | type or press a filter | List narrows `[to confirm]` as you type or on submit |
| No match | | Say nothing was found and offer to clear the search |
| Filtered | clear | All items |

## Must hold
- Pressed filters stay visible.

## Unknown
- Sorting, number of results per screen.
