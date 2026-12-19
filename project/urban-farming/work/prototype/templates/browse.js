// Browse template (draft: no app screen uses it yet): the person looks around.
// Areas: one h1, optional search and filters, then results, or the empty message.
// Not for: order steps (use summary or form).
// Required: heading, empty, results as children. Optional: search, filters, onClear.
// Example: the ?preview=browse frame in design-system/docs/design-system.html
const Browse = ({ heading, search, filters, empty, onClear, children }) =>
  h(React.Fragment, null, h('h1', null, heading), search, filters,
    React.Children.count(children) ? children : h(React.Fragment, null, h('p', { role: 'status' }, empty), onClear ? Btn('Clear search', { onClick: onClear }) : null));
