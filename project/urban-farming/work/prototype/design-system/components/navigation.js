// Navigation
const TABS = ['For you', 'Explore', 'Activities', 'Favourite', 'Cart']; // the five items DS.BottomNav draws
const NavBar = ({ active, hrefs, cartCount }) => h('nav', { className: 'navbar', 'aria-label': 'Main' },
  h('span', { 'aria-hidden': true }, h(DS.BottomNav, { active })), // its count badge sits off screen on a phone, so the link name carries the count
  h('div', null, TABS.map((t, i) => h('a', { key: t, href: hrefs[i], 'aria-current': active === i + 1 ? 'page' : undefined,
    'aria-label': t === 'Cart' && cartCount ? `Cart, ${cartCount} items` : t }))));
// A card that opens another screen; the chevron is the visual cue Figma draws on such rows.
const LinkCard = (href, ...children) => h('a', { className: 'card link', href }, ...children,
  h('span', { className: 'chev', 'aria-hidden': true }, h(DS.Icon, { name: 'IconsSolidIcEvaArrow' })));
const HomeBar =({ address, href }) => h('div', { className: 'field' },
  h('span', { 'aria-hidden': true, className: 'wrap' }, h(DS.TopBar, { text1: address, style: full })),
  h('a', { className: 'over', href, 'aria-label': 'Delivery address: ' + address }, h('span', { className: 'sr' }, address)));
