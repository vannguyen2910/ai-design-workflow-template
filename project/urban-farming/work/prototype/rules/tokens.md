# Tokens
Applies when: you style anything.  
Why: values from one place change together and stay in step with Figma.

## Do
- Take colour, spacing, radius and type only from `design-system/tokens/tokens.css`.
  Good: `gap: var(--space-2)`
  Bad: `gap: 16px`
- In hand-written CSS use `--space-*`, `--rounded-*` and `--text-*-size`.

## Don't
- No hex or `rgb()` colours, and no px values other than 0, 1 and 2.
- No new token without a comment in `tokens.css` saying why.
- Don't remove the "Contrast fix" block until Figma has the darker colours.

## Check
- `node design-system/tests/check.js` exits without output.
