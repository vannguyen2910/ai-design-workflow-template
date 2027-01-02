// Cart review: the items with quantity steppers, a price breakdown, a large total and one button.
// Areas: one h1, one card with item rows, a line, price rows, the total, one action.
// Not for: choosing how to pay or collect (use form); a finished order (use confirmation).
// Required: heading, items [{ key, image, title, detail, price, qty, onChange, min? }], total, empty. Optional: lines [[label, value]], action.
// Example: e2e-high-level-flow/urban-farm/screens/cart.html
const CartReview = ({ heading, items = [], lines = [], total, action, empty }) =>
  h(Summary, { heading, action: items.length ? action : null },
    items.length
      ? Card(...items.map(i => h('div', { className: 'cartitem', key: i.key }, h('img', { src: i.image, alt: '' }),
          h('div', null, h('strong', null, i.title), h('div', { className: 'small' }, i.detail), h('strong', { className: 'green' }, i.price)),
          h(Stepper, { label: i.title, value: i.qty, min: i.min, onChange: i.onChange }))),
        h(Line), ...lines.map(([k, v]) => KV(k, v)), h('div', { className: 'row total' }, h('span', null, 'Total'), h('strong', null, total)))
      : h('p', { role: 'status' }, empty));
