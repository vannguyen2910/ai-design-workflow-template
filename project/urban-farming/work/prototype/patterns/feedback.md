# Loading, empty and error messages

**When:** a screen has nothing to show yet, nothing at all, or something failed.
**Use:** field errors under the field; `Notice` for the whole screen; plain text for empty.
**Because:** the message belongs where the person can act on it.
**Not for:** confirming a placed order, which has its own screen.

## States

| From | Event | To |
|---|---|---|
| Waiting | longer than 1 second `[to confirm]` | Text "Loading" with role status |
| No content | | What is empty and one next step |
| Request fails | | `Notice` severity error, input kept, a way to retry |

## Must hold
- Colour is never the only sign of an error.

## Unknown
- Offline behaviour.
