// Run: node design-system/tests/check.js — AGENTS.md rule 1: colours and sizes only from tokens.css.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const tokens = new Set(fs.readFileSync(path.join(root, 'design-system/tokens/tokens.css'), 'utf8').match(/--[\w-]+(?=\s*:)/g));
const list = (dir, ext) => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(ext)).map(f => `${dir}/${f}`);
// every prototype keeps its screens in e2e-high-level-flow/<name>/screens
const listScreens = () => fs.readdirSync(path.join(root, 'e2e-high-level-flow')).filter(n => fs.existsSync(path.join(root, 'e2e-high-level-flow', n, 'screens'))).flatMap(n => list(`e2e-high-level-flow/${n}/screens`, '.html'));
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
  if (!/\bh\((Summary|Form|Browse)\b/.test(text)) fail(f, 'uses no template (Summary, Form or Browse)');
}
// showcase/manifest.js is the one list of templates and prototypes; it must match the files on disk
const manifestPath = path.join(root, 'showcase/manifest.js');
if (!fs.existsSync(manifestPath)) fail('showcase/manifest.js', 'not found');
else {
  const { TEMPLATES, PROTOTYPES } = new Function(fs.readFileSync(manifestPath, 'utf8') + '; return { TEMPLATES, PROTOTYPES }')();
  const { KIT } = new Function(fs.readFileSync(manifestPath, 'utf8') + '; return { KIT }')();
  for (const k of KIT) if (!fs.existsSync(path.join(root, k.path))) fail('showcase/manifest.js', `KIT lists ${k.path}, which does not exist`);
  const names = TEMPLATES.map(t => t.name).sort().join(), onDisk = list('templates', '.js').map(f => path.basename(f, '.js')).sort().join();
  if (names !== onDisk) fail('showcase/manifest.js', `TEMPLATES (${names}) differ from templates/*.js (${onDisk})`);
  const called = { Summary: 'summary', Form: 'form', Browse: 'browse' };
  const folders = fs.readdirSync(path.join(root, 'e2e-high-level-flow')).filter(n => fs.existsSync(path.join(root, 'e2e-high-level-flow', n, 'screens')));
  for (const n of folders) if (!PROTOTYPES.some(p => p.id === n)) fail(`e2e-high-level-flow/${n}`, 'not in showcase/manifest.js');
  for (const p of PROTOTYPES) {
    const dir = `e2e-high-level-flow/${p.id}`;
    if (!folders.includes(p.id)) { fail(dir, 'in manifest but no folder'); continue; }
    const onDiskScreens = list(`${dir}/screens`, '.html').map(f => path.basename(f));
    for (const f of onDiskScreens) if (!p.screens.some(s => s.file === f)) fail(`${dir}/screens/${f}`, 'not in showcase/manifest.js');
    const flowFile = `${dir}/flow.md`;
    const flow = fs.existsSync(path.join(root, flowFile)) ? fs.readFileSync(path.join(root, flowFile), 'utf8') : null;
    if (flow === null) fail(flowFile, 'missing');
    else for (const h of ['## Question', '## Viewer', '## Source', '## Steps']) if (!flow.split('\n').includes(h)) fail(flowFile, 'no ' + h);
    for (const s of p.screens) {
      if (!onDiskScreens.includes(s.file)) { fail(`${dir}/screens/${s.file}`, 'in manifest but no file'); continue; }
      const m = fs.readFileSync(path.join(root, `${dir}/screens/${s.file}`), 'utf8').match(/\bh\((Summary|Form|Browse)\b/);
      if (m && called[m[1]] !== s.template) fail(`${dir}/screens/${s.file}`, `manifest says ${s.template}, the screen calls ${called[m[1]]}`);
      if (flow !== null && !flow.includes(s.file)) fail(flowFile, `Steps do not mention ${s.file}`);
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
