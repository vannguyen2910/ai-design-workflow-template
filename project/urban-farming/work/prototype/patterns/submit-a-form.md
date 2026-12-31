# Submit and confirm

**When:** the person sends details that change something, such as an order, a sign-up or a saved setting.
**Use:** fields with a label each; one primary button that says what happens.
**Because:** nothing should be sent with missing or wrong details.
**Not for:** filters and search, which act at once.

## States

| From | Event | To |
|---|---|---|
| Form | a required field is empty or wrong | Stay; error under each field, what was typed is kept |
| Form | all fields valid | Sent once; a confirmation says what happened |
| Sending | button pressed again | Still sent once |
| Request fails | | Stay; say what failed and offer to retry |

## Must hold
- Errors say how to fix them.

## Unknown
- Which actions need a confirm step before sending.
