// Loads everything a screen needs, so no screen lists files itself.
// shortcut: document.write keeps load order with no build step; use a bundler beyond a prototype.
const ROOT = document.currentScript.src.replace(/templates\/page\.js.*$/, '');
// The prototype's data, relative to the screen; data-data="" loads none, data-data="path" loads another prototype's.
const DATA = document.currentScript.dataset.data ?? '../data/data.js';
document.write(
  ['tokens/tokens', 'components/components'].map(f => `<link rel="stylesheet" href="${ROOT}design-system/${f}.css">`).join('') +
  ['design-system/library/vendor/react', 'design-system/library/vendor/react-dom', 'design-system/library/vendor/mui'].map(f => `<script src="${ROOT}${f}.js"><\/script>`).join('') +
  (DATA ? `<script src="${DATA}"><\/script>` : '') +
  [...['base', 'actions', 'inputs', 'content', 'navigation'].map(f => 'design-system/components/' + f), 'design-system/tokens/theme', 'templates/form', 'templates/summary', 'templates/browse', 'templates/hero-home', 'templates/product-detail', 'templates/cart-review', 'templates/confirmation', 'templates/intro', 'templates/settings-list']
    .map(f => `<script src="${ROOT}${f}.js"><\/script>`).join('') +
  '<div id="root"></div>'
);
// The only shell: header from the library, the screen, then the optional bottom area.
// Usage: page({ title, back, home, tab, tabs, hrefs, bar, step }, ScreenComponent)
// step = 'end' when a screen shown twice in a walk-through is now the last step (see walk in showcase/manifest.js).
// home = { address, href } replaces the sub top bar; tab = 1..5 adds the bottom nav; bar = element pinned above it.
function page({ title, back, home, tab, tabs, hrefs = ['#', '#', '#', '#', 'cart.html'], bar, step }, Screen) {
  // Tells the page around the phone which screen is open, so its step list can follow.
  if (parent !== window) parent.postMessage({ screen: location.pathname.split('/').pop(), end: step === 'end' }, '*');
  ReactDOM.createRoot(document.getElementById('root')).render(h(ThemeRoot, null,
    // Fake phone status bar; CSS shows it only inside the wide-window phone frame.
    h('div', { className: 'status', 'aria-hidden': true }, h('span', null, '9:41'),
      h('span', null,
        h('svg', { viewBox: '0 0 18 12' }, [0, 1, 2, 3].map(i => h('rect', { key: i, x: i * 5, y: 9 - i * 3, width: 3, height: 3 + i * 3, rx: 1 }))),
        h('svg', { viewBox: '0 0 28 12' }, h('rect', { x: 0, y: 0, width: 24, height: 12, rx: 3, fill: 'none', stroke: 'currentColor' }), h('rect', { x: 2, y: 2, width: 20, height: 8, rx: 2 }), h('rect', { x: 25, y: 4, width: 2, height: 4, rx: 1 })))),
    tab && !home ? null : h('header', { className: 'top' }, home ? h(LocationBar, home) : h(TopBar, { title }), back ? h('a', { href: back, 'aria-label': 'Back', className: 'back' }, h(Icon, { d: ICONS.back })) : null),
    h('main', null, h(Screen)),
    tab || bar ? h('div', { className: 'bottom' }, bar, tab ? h(NavBar, { active: tab, tabs, hrefs, cartCount: order.items.length }) : null) : null));
}
