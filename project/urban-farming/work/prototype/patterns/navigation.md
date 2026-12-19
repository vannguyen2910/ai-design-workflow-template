# Moving between screens

**When:** always.
**Use:** `NavBar` (`page({ tab })`) on top-level screens; back arrow (`page({ back })`) on steps inside a task.
**Because:** a task in progress should not be left by accident.
**Not for:** links inside content.

## States

| From | Event | To |
|---|---|---|
| Top-level screen | press a tab | That screen; its tab is marked current |
| Step screen | back | The step before |
| Order placed | back | Not Payment `[to confirm]` |

## Must hold
- A screen has the nav bar or a back arrow, not both `[to confirm]`.

## Unknown
- Where For you, Explore, Activities and Favourite lead: those screens are not built.
