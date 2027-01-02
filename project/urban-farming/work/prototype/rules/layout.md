# Layout
Applies when: you add or change an app screen.  
Why: one shell keeps header, loading order and navigation the same everywhere.

## Do
- Every app screen calls `page()` from `templates/page.js`.
  Good: `page({ title: 'Check out', back: 'cart.html' }, Screen)`
  Bad: a screen with its own `<header>` or `<link>` tags
- Read the comment at the top of the template before using it.
- Inside it use `summary.js` (facts, one action), `form.js` (input, one submit) or `browse.js` (look around).
- In an opportunity journey, build each screen like the full-flow screen with the same template, and end with a confirmation, then Home.
- Design for a phone, 390px wide. Top-level screens get `tab`; steps get `back`.

## Don't
- Don't write a header, or load CSS and scripts yourself.
- Don't force a screen into a template: if none fits, say so and stop.
- `design-system.html` and `test.html` are not app screens; this rule does not apply to them.

## Check
- `node design-system/tests/check.js` fails a screen without `page()` or a template.
- Open the screen at 375px wide: no sideways scroll.
