// Showcase page. Device and Section live here, not in design-system/components/: they are for showing screens, not for building them.
const screenUrl = (p, s) => `../${dirOf(p)}/screens/${s.file}`;
// A screen on its own needs the sample order: a new buyer's cart is empty. The journeys bring their own samples.
const sampleUrl = (p, s) => screenUrl(p, s) + (p.opportunity ? '' : '?demo');
const flowUrl = p => `../${dirOf(p)}/flow.md`;
// Outside this folder: opens from the hub or from the files, not from a server started in this folder.
const OPPORTUNITY_MAP = '../../opportunity-map/opportunity-map.html';
const nameOf = p => p.name || p.title;
const allScreens = () => PROTOTYPES.flatMap(p => p.screens.map(s => ({ p, s })));
const usedBy = t => t.name === 'page' ? allScreens() : allScreens().filter(({ s }) => s.template === t.name);

// A phone: rounded bezel around a frame that shows a running screen.
const Device = ({ src, title }) => h('div', { className: 'device' }, h('iframe', { src, title, loading: 'lazy' }));
const Section = ({ id, title, lede, children }) => h('section', { id }, h('h1', null, title), h('p', { className: 'lede' }, lede), children);
const Link = (text, href) => h('a', { href }, text);

const OneView = () => h(Section, { id: 'one-view', title: 'Design System', lede: 'Everything a screen is built from, on one page: tokens, components, templates and patterns.' },
  h('p', null, `Three layers: tokens (colour, space, type), components (the pieces), templates (page, summary, form, browse, and six layouts built on them). ${TEMPLATES.length} templates, ${allScreens().length} screens and ${PROTOTYPES.length} prototype${PROTOTYPES.length === 1 ? '' : 's'} are built from it so far.`),
  h('div', { className: 'links' }, Btn('Open the Design System', { href: '../design-system/docs/design-system.html' })));

const TemplateCard = t => {
  const users = usedBy(t), ex = t.example && allScreens().find(({ s }) => s.file === t.example);
  return h('article', { key: t.name }, h('h2', null, t.name + '.js'), h('p', null, t.use),
    h('p', null, ex ? 'Example: ' + ex.s.title : users.length ? 'Used by: ' + (t.name === 'page' ? 'every screen' : users.map(({ s }) => s.title).join(', ')) : 'Not used by any screen yet.'),
    (users[0] || ex) ? h(Device, { src: sampleUrl((users[0] || ex).p, (users[0] || ex).s), title: `${t.name} example: ${(users[0] || ex).s.title}` }) : null);
};
const Templates = () => h(Section, { id: 'templates', title: 'Templates', lede: 'Each screen is one template. A template decides the layout, so a screen only fills it.' },
  h('div', { className: 'devices' }, TEMPLATES.map(TemplateCard)));

const Screens = () => h(Section, { id: 'screens', title: 'Screens', lede: 'Every screen that is built, running for real. Tap inside a phone to use it.' },
  PROTOTYPES.map(p => h('div', { key: p.id, className: 'shot' }, h('h2', null, p.title),
    h('div', { className: 'devices' }, p.screens.map(s => h('article', { key: s.file, className: 'shot' },
      h(Device, { src: sampleUrl(p, s), title: s.title }), h('h3', null, s.title), h('span', { className: 'tag' }, s.template), h('p', null, s.does)))))));

// Where a prototype comes from: opportunity, process map, prototype. Links open in a new tab.
const Chain = p => {
  const out = (text, href) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
  const steps = [p.opportunity && out('Opportunity', `${OPPORTUNITY_MAP}#${p.id}`), (p.opportunity || p.map) && out('Process map', p.opportunity ? `../${dirOf(p)}/process-map.html` : p.map), h('strong', { 'aria-current': 'page' }, 'Prototype')].filter(Boolean);
  return h('nav', { className: 'chain', 'aria-label': 'Where this comes from' }, steps.map((s, i) => h(React.Fragment, { key: i }, i ? h('span', { 'aria-hidden': true }, '→') : null, s)));
};
// One page is one prototype: prototypes.html?p=<id>. Without an id, or with an unknown one, it is the first in the manifest.
// #p=<id> works too: the hub's link check does not accept ?p=.
const shown = PROTOTYPES.find(p => p.id === new URLSearchParams(location.search || location.hash.slice(1)).get('p')) || PROTOTYPES[0];
// The steps of the walk-through beside the running phone. Each screen reports itself (templates/page.js), so the list follows the phone.
const Walk = ({ p }) => {
  const steps = p.walk.map(w => ({ ...p.screens.find(s => s.file === w.url.split('?')[0]), ...w })), url = w => screenUrl(p, { file: w.url });
  const phone = React.useRef(null), [at, setAt] = React.useState(0);
  React.useEffect(() => {
    const follow = e => { const f = phone.current.querySelector('iframe'); if (e.source === f.contentWindow) setAt(steps.findIndex(s => s.file === e.data.screen && !!s.end === !!e.data.end)); };
    addEventListener('message', follow); return () => removeEventListener('message', follow);
  }, []);
  const go = w => phone.current.querySelector('iframe').contentWindow.location.replace(new URL(url(w), location.href));
  return h('div', { className: 'walk' },
    h('nav', { 'aria-label': 'Steps' }, h('h2', null, 'Steps'), h('p', { className: 'caption' }, 'Use the phone, or select a step to jump to it.'),
      h('ol', null, steps.map((s, i) => h('li', { key: i }, h('button', { type: 'button', 'aria-current': i === at ? 'step' : undefined, onClick: () => go(s) }, h('span', { className: 'num' }, i + 1), h('span', null, h('strong', null, s.title), h('span', null, s.does))))))),
    h('div', { ref: phone }, h(Device, { src: url(steps[0]), title: nameOf(p) + ' prototype' })));
};
const Prototype = () => {
  const p = shown, first = p.screens.find(s => s.file === p.start);
  return h(Section, { id: p.id, title: nameOf(p), lede: p.opportunity || p.lede },
    h('div', { className: 'shot' }, Chain(p), h('p', null, h('strong', null, 'Question: '), p.question),
      p.walk ? h(Walk, { p }) : first ? h(Device, { src: screenUrl(p, first), title: nameOf(p) + ' prototype' }) : h('p', null, 'No screens yet.'),
      h('div', { className: 'links' }, first ? Link('Open full screen', screenUrl(p, first) + (p.walk ? '?start' : '')) : null, Link('Read the flow', flowUrl(p)), Link('Known gaps', '../docs/KNOWN-GAPS.md')),
      h('p', null, h('strong', null, 'Viewer: '), p.viewer),
      p.solutions ? h('div', null, h('strong', null, 'Solutions tried'), h('ul', null, p.solutions.map(s => h('li', { key: s }, s)))) : null,
      h('p', null, h('strong', null, 'Built from: '), p.source)));
};

const CopyKit = () => h(Section, { id: 'copy-kit', title: 'Copy this kit', lede: 'To build your own prototype, copy these into your project, then make a prototype from your user flow.' },
  h('ul', null, KIT.map(k => h('li', { key: k.path }, h('code', null, k.path), ' ' + k.what))),
  h('ol', null,
    h('li', null, 'Run ', h('code', null, 'python3 -m http.server 4341'), ' in the copied folder.'),
    h('li', null, 'Make a prototype: ', h('code', null, 'node tools/new-prototype.js <name> "<question>"'), '.'),
    h('li', null, 'Write ', h('code', null, 'flow.md'), ' from your user flow: the steps, and what can go wrong at each.'),
    h('li', null, 'Ask the AI to plan the screens from ', h('code', null, 'flow.md'), ' and ', h('code', null, 'AGENTS.md'), ', then build one screen at a time.'),
    h('li', null, 'Run ', h('code', null, 'node design-system/tests/check.js'), ' before you call it done.')));

// kit.html is what you copy; prototypes.html shows one prototype at a time. nav = [link, text, current?].
const PAGES = {
  kit: { nav: [['#one-view', 'Design System'], ['#templates', 'Templates'], ['#screens', 'Screens'], ['#copy-kit', 'Copy this kit']], parts: [OneView, Templates, Screens, CopyKit] },
  prototypes: { nav: PROTOTYPES.map(p => ['?p=' + p.id, nameOf(p), p === shown]), parts: [Prototype] },
}[PAGE];
const Showcase = () => h('div', { className: 'shell' },
  h('nav', { className: 'side', 'aria-label': PAGE === 'kit' ? 'Sections' : 'Prototypes' }, h('strong', null, 'Urban Farm'), h('div', null, PAGES.nav.map(([href, text, current]) => h('a', { key: href, href, 'aria-current': current ? 'page' : undefined }, text)))),
  h('main', null, PAGES.parts.map((C, i) => h(C, { key: i }))));
// wait for tokens.css before drawing
addEventListener('load', () => { document.body.className = 'docs'; if (PAGE === 'prototypes') document.title = nameOf(shown) + ' · Urban Farm'; ReactDOM.createRoot(document.getElementById('root')).render(h(ThemeRoot, null, h(Showcase))); });
