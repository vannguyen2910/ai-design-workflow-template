// Settings list: who the person is, then grouped rows that open other screens.
// Areas: avatar and name, an optional banner, groups of rows under a small label, one quiet action.
// Not for: editing one thing (use form); a long list of results (use browse).
// Required: heading, name, groups [{ label, rows: [{ label, href, icon }] }]. Optional: banner (Banner props), action.
// Example: e2e-high-level-flow/urban-farm/screens/account.html
const SettingsList = ({ heading, name, banner, groups = [], action }) =>
  h(Summary, { heading, quiet: true, action },
    h('div', { className: 'who' }, h(M.Avatar, { sx: { width: '8.5rem', height: '8.5rem', fontSize: '3rem', bgcolor: 'warning.light', color: 'text.primary' } }, name.slice(0, 1)),
      h(M.Typography, { variant: 'h5', fontWeight: 700 }, name)),
    banner ? h(Banner, banner) : null,
    groups.map(g => h('div', { className: 'list', key: g.label }, SectionLabel(g.label), g.rows.map(r => h(ListRow, { key: r.label, ...r })))));
