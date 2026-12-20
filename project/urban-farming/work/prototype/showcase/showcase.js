// Showcase page. Device and Section live here, not in design-system/components/: they are for showing screens, not for building them.
const screenUrl = (p, s) => `../e2e-high-level-flow/${p.id}/screens/${s.file}`;
const flowUrl = p => `../e2e-high-level-flow/${p.id}/flow.md`;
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
    (users[0] || ex) ? h(Device, { src: screenUrl((users[0] || ex).p, (users[0] || ex).s), title: `${t.name} example: ${(users[0] || ex).s.title}` }) : null);
};
const Templates = () => h(Section, { id: 'templates', title: 'Templates', lede: 'Each screen is one template. A template decides the layout, so a screen only fills it.' },
  h('div', { className: 'devices' }, TEMPLATES.map(TemplateCard)));

const Screens = () => h(Section, { id: 'screens', title: 'Screens', lede: 'Every screen that is built, running for real. Tap inside a phone to use it.' },
  PROTOTYPES.map(p => h('div', { key: p.id, className: 'shot' }, h('h2', null, p.title),
    h('div', { className: 'devices' }, p.screens.map(s => h('article', { key: s.file, className: 'shot' },
      h(Device, { src: screenUrl(p, s), title: s.title }), h('h3', null, s.title), h('span', { className: 'tag' }, s.template), h('p', null, s.does)))))));

const PrototypeCard = p => {
  const first = p.screens.find(s => s.file === p.start);
  return h('article', { key: p.id, 'data-prototype': p.id, className: 'shot' },
    h('h2', null, p.title), h('p', null, h('strong', null, 'Question: '), p.question), h('p', null, h('strong', null, 'Viewer: '), p.viewer),
    h('p', null, h('strong', null, 'Built from: '), p.source),
    first ? h(Device, { src: screenUrl(p, first), title: p.title + ' prototype' }) : h('p', null, 'No screens yet.'),
    h('div', { className: 'links' }, first ? Link('Open full screen', screenUrl(p, first)) : null, Link('Read the flow', flowUrl(p)), Link('Known gaps', '../docs/KNOWN-GAPS.md')));
};
const Prototypes = () => h(Section, { id: 'prototypes', title: 'E2E high level flow', lede: 'Each prototype answers one question and is built from a user flow.' }, PROTOTYPES.map(PrototypeCard));

const CopyKit = () => h(Section, { id: 'copy-kit', title: 'Copy this kit', lede: 'To build your own prototype, copy these into your project, then make a prototype from your user flow.' },
  h('ul', null, KIT.map(k => h('li', { key: k.path }, h('code', null, k.path), ' ' + k.what))),
  h('ol', null,
    h('li', null, 'Run ', h('code', null, 'python3 -m http.server 4341'), ' in the copied folder.'),
    h('li', null, 'Make a prototype: ', h('code', null, 'node tools/new-prototype.js <name> "<question>"'), '.'),
    h('li', null, 'Write ', h('code', null, 'flow.md'), ' from your user flow: the steps, and what can go wrong at each.'),
    h('li', null, 'Ask the AI to plan the screens from ', h('code', null, 'flow.md'), ' and ', h('code', null, 'AGENTS.md'), ', then build one screen at a time.'),
    h('li', null, 'Run ', h('code', null, 'node design-system/tests/check.js'), ' before you call it done.')));

// Two pages: kit.html (what you copy) and prototypes.html (what was built from a user flow).
const PAGES = {
  kit: { nav: [['one-view', 'Design System'], ['templates', 'Templates'], ['screens', 'Screens'], ['copy-kit', 'Copy this kit']], parts: [OneView, Templates, Screens, CopyKit] },
  prototypes: { nav: [['prototypes', 'E2E high level flow']], parts: [Prototypes] },
}[PAGE];
const Showcase = () => h('div', { className: 'shell' },
  h('nav', { className: 'side', 'aria-label': 'Sections' }, h('strong', null, 'Urban Farm'), h('div', null, PAGES.nav.map(([id, text]) => h('a', { key: id, href: '#' + id }, text)))),
  h('main', null, PAGES.parts.map((C, i) => h(C, { key: i }))));
// wait for tokens.css before drawing
addEventListener('load', () => { document.body.className = 'docs'; ReactDOM.createRoot(document.getElementById('root')).render(h(ThemeRoot, null, h(Showcase))); });
