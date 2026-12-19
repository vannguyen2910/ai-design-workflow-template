// Loaded first. Wrappers around MUI v5 (../library/vendor/mui.js), themed from the tokens by ../tokens/theme.js.
const h = React.createElement;
const M = window.MaterialUI;
const Card = (...c) => h('div', { className: 'card' }, ...c);
const Head = (title, sub) => h('div', { className: 'head' }, h(M.Typography, { variant: 'h4', component: 'h2', fontSize: '1.5rem', lineHeight: '2.25rem' }, title), sub ? h(M.Typography, { variant: 'body2', color: 'text.secondary', component: 'div' }, sub) : null);
const KV = (a, b) => h('div', { className: 'kv', key: a }, h(M.Typography, { variant: 'body2', color: 'text.secondary', component: 'span' }, a), h(M.Typography, { variant: 'body2', fontWeight: 600, component: 'span' }, b));
const Line = () => h(M.Divider, { component: 'div' });
const Icon = ({ d }) => h('svg', { viewBox: '0 0 24 24', 'aria-hidden': true, className: 'icon' }, h('path', { d }));
const ICONS = {
  store: 'M4 9l1-5h14l1 5M4 9v11h16V9M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0M9 20v-6h6v6', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  back: 'M15 5l-7 7 7 7', chevron: 'M9 5l7 7-7 7', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', pin: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', card: 'M3 6h18v12H3zM3 10h18', shield: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.500v.01', mail: 'M3 6h18v12H3zM3 7l9 7 9-7', restart: 'M4 12a8 8 0 1 0 3-6.200M4 4v5h5',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5', calendar: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z', cart: 'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01',
};
