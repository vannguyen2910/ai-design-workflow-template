// Navigation
const TABS = [['For you', 'home'], ['Explore', 'search'], ['Activities', 'calendar'], ['Favourite', 'heart'], ['Cart', 'cart']];
// tabs = [[label, icon], ...] replaces the default five.
const NavBar = ({ active, hrefs, cartCount, tabs = TABS }) => h(M.BottomNavigation, { component: 'nav', 'aria-label': 'Main', value: active - 1, showLabels: true, className: 'navbar' },
  tabs.map(([t, icon], i) => h(M.BottomNavigationAction, { key: t, component: 'a', href: hrefs[i], label: t, icon: h(Icon, { d: ICONS[icon] }), 'aria-current': active === i + 1 ? 'page' : undefined,
    'aria-label': t === 'Cart' && cartCount ? `Cart, ${cartCount} items` : t })));
// A card that opens another screen; the chevron is the visual cue on such rows.
const LinkCard = (href, ...children) => h('a', { className: 'card link', href }, ...children, h('span', { className: 'chev', 'aria-hidden': true }, h(Icon, { d: ICONS.chevron })));
const LocationBar = ({ address, href }) => h('a', { className: 'location', href, 'aria-label': 'Location: ' + address }, h(Icon, { d: ICONS.pin }), h(M.Typography, { variant: 'subtitle2', component: 'span' }, address));
const TopBar = ({ title }) => h(M.Typography, { variant: 'subtitle1', component: 'div', align: 'left', fontWeight: 700, className: 'subtop' }, title);
// Settings-style list: a small caption, then rows that open another screen.
const SectionLabel = text => h(M.Typography, { variant: 'overline', component: 'div', color: 'text.secondary' }, text);
const ListRow = ({ label, href, icon }) => h(M.ListItemButton, { component: 'a', href: href || '#', divider: true }, h(M.ListItemIcon, null, h(Icon, { d: ICONS[icon] })), h(M.ListItemText, { primary: label }));
// A dark highlighted card: a title, a few lines and one action.
const Banner = ({ title, lines = [], action }) => h('div', { className: 'banner' }, h('div', null, h(M.Typography, { variant: 'subtitle1', component: 'div', fontWeight: 700 }, title), lines.map(l => h(M.Typography, { key: l, variant: 'body2', component: 'div' }, l))), action);
