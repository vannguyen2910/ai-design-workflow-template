# Components
Applies when: you add or change a control.  
Why: the library only draws; the wrappers in `components/` add keyboard and screen reader support.

## Do
- Use library components (`design-system/library/vendor/ds-bundle.js`) through `design-system/components/`.
  Good: `Btn('Check out', { href: 'checkout.html' })`
  Bad: `h(DS.Button, { text1: 'Check out' })` in a screen (not clickable by keyboard)
- Read `design-system/docs/design-system.html` first: use, avoid and known issues per component.
- Keep `design-system/components/components.css` for layout only.

## Don't
- Don't draw your own version of a component.
- Don't edit `library/vendor/` by hand. Library changes go in `design-system/library/patch-library.js`,
  which must be run again after every re-export.

## Check
- Open http://localhost:4341/design-system/tests/test.html: the tab title is `PASS`.
