// Run: node design-system/tests/check.js — AGENTS.md rule 1: colours and sizes only from tokens.css.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const tokens = new Set(fs.readFileSync(path.join(root, 'design-system/tokens/tokens.css'), 'utf8').match(/--[\w-]+(?=\s*:)/g));
const list = (dir, ext) => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(ext)).map(f => `${dir}/${f}`);
// every prototype keeps its screens in <group>/<name>/screens
const prototypeDirs = () => ['e2e-high-level-flow', 'opportunity-journeys'].filter(g => fs.existsSync(path.join(root, g))).flatMap(g => fs.readdirSync(path.join(root, g)).map(n => `${g}/${n}`)).filter(d => fs.existsSync(path.join(root, d, 'screens')));
const listScreens = () => prototypeDirs().flatMap(d => list(`${d}/screens`, '.html'));
const files = ['design-system/components/components.css', ...list('design-system/components', '.js'), 'design-system/docs/design-system.html', ...list('templates', '.js'), ...listScreens(), 'showcase/showcase.js', 'showcase/showcase.css'];
let bad = 0;
for (const f of files) fs.readFileSync(path.join(root, f), 'utf8').split('\n').forEach((line, i) => {
  const found = [
    ...(line.match(/#[0-9a-fA-F]{3,8}\b(?![\w-])|rgba?\(/g) || []),
    ...(line.match(/(?<![\w.-])\d*\.?\d+px/g) || []).filter(v => !['0px', '1px', '2px'].includes(v)),
    ...[...line.matchAll(/var\((--[\w-]+)(?=[),])/g)].filter(m => !tokens.has(m[1])).map(m => m[1]),
  ];
  for (const v of found) { console.log(`${f}:${i + 1} ${v}`); bad++; }
});
// rules/ and the AGENTS.md index must not drift apart
const fail = (f, msg) => { console.log(`${f}: ${msg}`); bad++; };
const index = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8');
const rules = fs.existsSync(path.join(root, 'rules')) ? list('rules', '.md') : [];
for (const name of ['scope', 'tokens', 'components', 'layout', 'data-and-content', 'states', 'accessibility', 'done'])
  if (!rules.includes(`rules/${name}.md`)) fail(`rules/${name}.md`, 'missing');
for (const f of rules) {
  const text = fs.readFileSync(path.join(root, f), 'utf8').trimEnd();
  for (const h of ['## Do', "## Don't", '## Check']) if (!text.split('\n').includes(h)) fail(f, 'no ' + h);
  if (text.split('\n').length > 25) fail(f, 'longer than 25 lines');
  if (!index.includes(f)) fail(f, 'not listed in AGENTS.md');
}
// AGENTS.md: every app screen is page() with one of the templates
for (const f of listScreens()) {
  const text = fs.readFileSync(path.join(root, f), 'utf8');
  if (!/\bpage\(/.test(text)) fail(f, 'does not call page()');
  if (!/\bh\((Summary|Form|Browse|HeroHome|ProductDetail|CartReview|Confirmation|Intro|SettingsList)\b/.test(text)) fail(f, 'uses no template (one of templates/*.js)');
}
// showcase/manifest.js is the one list of templates and prototypes; it must match the files on disk
const manifestPath = path.join(root, 'showcase/manifest.js');
if (!fs.existsSync(manifestPath)) fail('showcase/manifest.js', 'not found');
else {
  const { TEMPLATES, PROTOTYPES, dirOf } = new Function(fs.readFileSync(manifestPath, 'utf8') + '; return { TEMPLATES, PROTOTYPES, dirOf }')();
  const { KIT } = new Function(fs.readFileSync(manifestPath, 'utf8') + '; return { KIT }')();
  for (const k of KIT) if (!fs.existsSync(path.join(root, k.path))) fail('showcase/manifest.js', `KIT lists ${k.path}, which does not exist`);
  const names = TEMPLATES.map(t => t.name).sort().join(), onDisk = list('templates', '.js').map(f => path.basename(f, '.js')).sort().join();
  if (names !== onDisk) fail('showcase/manifest.js', `TEMPLATES (${names}) differ from templates/*.js (${onDisk})`);
  const component = name => name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(''); // product-detail -> ProductDetail
  const folders = prototypeDirs();
  for (const d of folders) if (!PROTOTYPES.some(p => dirOf(p) === d)) fail(d, 'not in showcase/manifest.js');
  // a journey quotes its opportunity word for word; the map is outside this folder, so a copied kit skips this
  const plain = f => fs.readFileSync(f, 'utf8').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const mapFile = path.join(root, '../opportunity-map/opportunity-map.html'), opportunities = fs.existsSync(mapFile) ? plain(mapFile) : null;
  for (const p of PROTOTYPES.filter(p => p.opportunity)) {
    if (!p.who || !p.name || !(p.solutions || []).length) fail(dirOf(p), 'needs who, name and solutions in showcase/manifest.js');
    if (opportunities && !opportunities.includes(p.opportunity)) fail(dirOf(p), 'its opportunity is not worded as in the opportunity map');
    if (p.screens.length && !fs.existsSync(path.join(root, dirOf(p), 'process-map.html'))) fail(dirOf(p), 'no process-map.html');
  }
  for (const p of PROTOTYPES) {
    const dir = dirOf(p);
    if (!folders.includes(dir)) { fail(dir, 'in manifest but no folder'); continue; }
    const onDiskScreens = list(`${dir}/screens`, '.html').map(f => path.basename(f));
    for (const f of onDiskScreens) if (!p.screens.some(s => s.file === f)) fail(`${dir}/screens/${f}`, 'not in showcase/manifest.js');
    const flowFile = `${dir}/flow.md`;
    const flow = fs.existsSync(path.join(root, flowFile)) ? fs.readFileSync(path.join(root, flowFile), 'utf8') : null;
    if (flow === null) fail(flowFile, 'missing');
    else for (const h of ['## Question', '## Viewer', '## Source', '## Steps']) if (!flow.split('\n').includes(h)) fail(flowFile, 'no ' + h);
    for (const w of p.walk || []) if (!onDiskScreens.includes(w.url.split('?')[0])) fail(dir, `walk step ${w.url} has no screen`);
    for (const s of p.screens) {
      if (!onDiskScreens.includes(s.file)) { fail(`${dir}/screens/${s.file}`, 'in manifest but no file'); continue; }
      if (!fs.readFileSync(path.join(root, `${dir}/screens/${s.file}`), 'utf8').includes(`h(${component(s.template)},`)) fail(`${dir}/screens/${s.file}`, `manifest says ${s.template}, the screen does not call ${component(s.template)}`);
      if (flow !== null && !flow.includes(s.file)) fail(flowFile, `Steps do not mention ${s.file}`);
    }
  }
}
// a journey looks like the full flow: no styling of its own, no class the full flow or the kit does not use, and a Confirmation before Home
{
  const { PROTOTYPES, dirOf } = new Function(fs.readFileSync(manifestPath, 'utf8') + '; return { PROTOTYPES, dirOf }')();
  const classes = text => [...text.matchAll(/className: '([^']*)'/g)].flatMap(m => m[1].split(' '));
  const read = f => fs.readFileSync(path.join(root, f), 'utf8');
  const known = new Set([...list('design-system/components', '.js'), ...list('templates', '.js'), ...listScreens().filter(f => f.startsWith('e2e'))].flatMap(f => classes(read(f))));
  for (const p of PROTOTYPES.filter(p => p.opportunity && p.screens.length)) {
    const walk = (p.walk || []).map(w => p.screens.find(s => s.file === w.url.split('?')[0])?.template);
    if (walk[0] !== 'hero-home' || walk.at(-1) !== 'hero-home' || walk.at(-2) !== 'confirmation') fail(dirOf(p), 'the walk must start on Home and end with a confirmation, then Home');
    for (const s of p.screens) {
      const f = `${dirOf(p)}/screens/${s.file}`, text = read(f);
      if (/\bstyle:/.test(text)) fail(f, 'has its own style; use a component or a class of the kit');
      for (const c of classes(text)) if (!known.has(c)) fail(f, `class "${c}" is not used in the full flow or the kit`);
    }
  }
}
// The Design System stays generic: no use-case words in components, templates, docs or patterns (the brand name is allowed).
const USE_CASE = /\b(farms?|bags?|delivery|checkout|harvest|subscriptions?)\b/i;
const generic = ['design-system/components/base.js', ...list('design-system/components', '.js'), 'design-system/docs/design-system.html', ...list('templates', '.js'), ...list('patterns', '.md')];
for (const f of new Set(generic)) fs.readFileSync(path.join(root, f), 'utf8').split('\n').forEach((line, i) => {
  if (/Example:|data-data=|UrbanFarmingDesignSystem|e2e-high-level-flow\/|\.\.\/\.\.|method: .delivery./.test(line)) return;
  const m = line.replace(/Urban ?Farm(ing)?/gi, '').match(USE_CASE);
  if (m) { bad++; console.log(`${f}:${i + 1}: use-case word "${m[0]}"`); }
});
process.exit(bad ? 1 : 0);
