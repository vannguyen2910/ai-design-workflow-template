// Run: node design-system/tests/check.js — AGENTS.md rule 1: colours and sizes only from tokens.css.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const tokens = new Set(fs.readFileSync(path.join(root, 'design-system/tokens/tokens.css'), 'utf8').match(/--[\w-]+(?=\s*:)/g));
const list = (dir, ext) => fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(ext)).map(f => `${dir}/${f}`);
const files = ['design-system/components/components.css', ...list('design-system/components', '.js'), 'design-system/docs/design-system.html', ...list('templates', '.js'), ...list('screens', '.html')];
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
for (const f of list('screens', '.html')) {
  const text = fs.readFileSync(path.join(root, f), 'utf8');
  if (!/\bpage\(/.test(text)) fail(f, 'does not call page()');
  if (!/\bh\((Summary|Form|Browse)\b/.test(text)) fail(f, 'uses no template (Summary, Form or Browse)');
}
process.exit(bad ? 1 : 0);
