// Summary template: the person reads facts and takes one next step.
// Areas: one h1, cards of facts, one action.
// Not for: typing or choosing (use form); looking around (use browse).
// Required: heading. Optional: action (one only), cards as children.
// Example: screens/cart.html
const Summary = ({ heading, action, children }) =>
  h(React.Fragment, null, h('h1', null, heading), children, action);
