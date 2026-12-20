// Product detail: a full-width picture on top, then the choices, then one add button.
// Areas: full-width image, one h1, cards of choices (size, quantity, extras), sideways shelves, one button.
// Not for: a list to scan (use browse); an order summary (use summary).
// Required: heading, image, alt, button, onSubmit, choices as children. Optional: none.
// Example: e2e-high-level-flow/urban-farm/screens/product.html
const ProductDetail = ({ heading, image, alt, button, onSubmit, children }) =>
  h(Form, { heading, button, onSubmit, plain: false, hero: h('div', { className: 'bleed' }, h(Photo, { src: image, alt, ratio: '1:1' })) }, children);
