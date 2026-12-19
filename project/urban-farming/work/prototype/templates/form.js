// Form template: the person types or chooses, then submits once.
// Areas: one h1, cards of inputs, one submit button.
// Not for: only reading information (use summary).
// Required: heading, button, onSubmit, at least one input as a child.
// Example: screens/payment.html
const Form = ({ heading, button, onSubmit, children }) =>
  h('form', { onSubmit, noValidate: true }, h('h1', null, heading), children, Btn(button));
