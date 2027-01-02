# Rules (read before every build)

## Always
1. Colour, spacing, radius and type: only variables from `design-system/tokens/tokens.css`.
2. Only library components, used through `design-system/components/`.
3. Money, delivery, date and payment come from the prototype's `data/data.js`.
4. Follow `rules/done.md` before saying something is done.
5. A new prototype starts with `node tools/new-prototype.js <name> "<question>"`; never copy another prototype's screens. For an opportunity add `--opportunity "<statement>" --who "<who>"`, and draw its map with `node tools/process-map.js <name>`. Start and end a journey on Home, and list its steps under `walk` in `showcase/manifest.js`.

## Read before you…

| Task | Read |
|---|---|
| Start any task | `rules/scope.md` |
| Style anything | `rules/tokens.md` |
| Add or change a control | `rules/components.md`, `rules/accessibility.md` |
| Add or change a screen | `rules/layout.md`, `rules/components.md`, `rules/states.md`, `rules/data-and-content.md`, `rules/accessibility.md` |
| Write text or show a value | `rules/data-and-content.md` |
| Start a prototype | `docs/README.md` (Add a prototype), then that prototype's `flow.md` |
| Finish | `rules/done.md` |
