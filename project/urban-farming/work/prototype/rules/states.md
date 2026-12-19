# States
Applies when: you add or change anything a person can do.  
Why: the old prototype placed an order with empty card fields.

## Do
- Read `patterns/` first and build every state in the matching pattern.
- Cover empty, loading, error and success where they can happen.
- Keep what the person typed after an error.

## Don't
- Don't decide a `[to confirm]` silently: say what you chose.

## Check
- Every row of the pattern's state table was tried.
