// Usage: node tools/new-prototype.js <name> "<question>" [--root DIR]
// Makes e2e-high-level-flow/<name>/ (flow.md, README.md, data/data.js, screens/) and adds it to showcase/manifest.js.
const fs = require('fs'), path = require('path');
const argv = process.argv.slice(2), at = argv.indexOf('--root');
const root = at >= 0 ? argv.splice(at, 2)[1] : path.join(__dirname, '..');
const [name, question] = argv;
const die = msg => { console.error(msg); process.exit(1); };
if (!name || !question) die('Usage: node tools/new-prototype.js <name> "<question>"');
if (!/^[a-z][a-z0-9-]*$/.test(name)) die(`"${name}": use lowercase letters, digits and hyphens, starting with a letter`);
const dir = path.join(root, 'e2e-high-level-flow', name), manifest = path.join(root, 'showcase/manifest.js');
if (fs.existsSync(dir)) die(`e2e-high-level-flow/${name} already exists; nothing was changed`);
const marker = '  // scaffold:prototypes';
const src = fs.readFileSync(manifest, 'utf8');
if (!src.includes(marker)) die(`showcase/manifest.js has no "${marker.trim()}" line`);

const title = name.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
const files = {
  'flow.md': `# ${title} flow

## Question
${question}

## Viewer
Who sees this prototype, and what they do next.

## Source
\`docs/user-flow.md\`: name the Flow this is built from.

## Steps

| Screen file | What the person does | What can go wrong |
|---|---|---|
| \`first-screen.html\` | | |

## Branches
-
`,
  'README.md': `# ${title}

Built from the One View and \`flow.md\`. Start with the Screen plan prompt in \`docs/demo-script.md\`, then build one screen at a time.

Open: http://localhost:4341/e2e-high-level-flow/${name}/screens/ (run \`python3 -m http.server 4341\` in the prototype folder).

Add each screen to \`showcase/manifest.js\` and to the Steps table in \`flow.md\`; \`node design-system/tests/check.js\` fails until both match the files.
`,
  'data/data.js': `// The data every screen of this prototype reads (rules/data-and-content.md). Add what your screens need.
const NS = '${name}';
const NEW = () => ({ items: [] });
const load = k => JSON.parse(sessionStorage.getItem(NS + ':' + k) || 'null');
const put = (k, v) => sessionStorage.setItem(NS + ':' + k, JSON.stringify(v));
const reset = () => Object.keys(sessionStorage).filter(k => k.startsWith(NS + ':')).forEach(k => sessionStorage.removeItem(k));
const order = load('order') || NEW();
const save = () => put('order', order);
const euro = n => '€' + n.toFixed(2).replace('.', ',');
`,
};
for (const [f, text] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), text); }
fs.mkdirSync(path.join(dir, 'screens'), { recursive: true });
fs.writeFileSync(path.join(dir, 'screens/.gitkeep'), ''); // git does not keep an empty folder
const entry = `  { id: ${JSON.stringify(name)}, title: ${JSON.stringify(title)}, start: '', source: 'To fill in.', question: ${JSON.stringify(question)}, viewer: 'To fill in.', screens: [] },\n`;
fs.writeFileSync(manifest, src.replace(marker, entry + marker));
console.log(`Created e2e-high-level-flow/${name}/ and added it to showcase/manifest.js. Next: fill in flow.md, then build screens.`);
