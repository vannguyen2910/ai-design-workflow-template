// Loads everything a screen needs, so no screen lists files itself.
// shortcut: document.write keeps load order with no build step; use a bundler beyond a prototype.
const ROOT = document.currentScript.src.replace(/templates\/page\.js.*$/, '');
document.write(
  ['tokens/tokens', 'components/components'].map(f => `<link rel="stylesheet" href="${ROOT}design-system/${f}.css">`).join('') +
  ['design-system/library/vendor/react', 'design-system/library/vendor/react-dom', 'design-system/library/vendor/ds-bundle', 'data/order',
    ...['base', 'actions', 'inputs', 'content', 'navigation'].map(f => 'design-system/components/' + f), 'templates/form', 'templates/summary', 'templates/browse']
    .map(f => `<script src="${ROOT}${f}.js"><\/script>`).join('') +
  '<div id="root"></div>'
);
// The only shell: header from the library, the screen, then the optional bottom area.
// Usage: page({ title, back, home, tab, hrefs, bar }, ScreenComponent)
// home = { address, href } replaces the sub top bar; tab = 1..5 adds the bottom nav; bar = element pinned above it.
function page({ title, back, home, tab, hrefs = ['#', '#', '#', '#', 'cart.html'], bar }, Screen) {
  ReactDOM.createRoot(document.getElementById('root')).render(h(React.Fragment, null,
    h('header', { className: 'top' }, home ? h(HomeBar, home) : h(DS.SubTopBar, { text1: title }), back ? h('a', { href: back, 'aria-label': 'Back' }) : null),
    h('main', null, h(Screen)),
    tab || bar ? h('div', { className: 'bottom' }, bar, tab ? h(NavBar, { active: tab, hrefs, cartCount: order.items.length }) : null) : null));
}
