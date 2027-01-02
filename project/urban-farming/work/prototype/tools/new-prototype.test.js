// Run: node tools/new-prototype.test.js — checks the scaffold in a temporary copy, never in the real prototype.
const assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const script = path.join(__dirname, 'new-prototype.js');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'proto-'));
fs.mkdirSync(path.join(root, 'showcase')); fs.mkdirSync(path.join(root, 'e2e-high-level-flow'));
fs.copyFileSync(path.join(__dirname, '..', 'showcase/manifest.js'), path.join(root, 'showcase/manifest.js'));
const run = (...args) => spawnSync('node', [script, ...args, '--root', root], { encoding: 'utf8' });
const exists = f => fs.existsSync(path.join(root, f));

let r = run('find-food', 'Can a person find a farm near them in under a minute?');
assert.strictEqual(r.status, 0, r.stderr);
for (const f of ['flow.md', 'README.md', 'data/data.js']) assert(exists(`e2e-high-level-flow/find-food/${f}`), 'missing ' + f);
assert(exists('e2e-high-level-flow/find-food/screens'), 'missing screens/');
const flow = fs.readFileSync(path.join(root, 'e2e-high-level-flow/find-food/flow.md'), 'utf8');
for (const h of ['## Question', '## Viewer', '## Source', '## Steps']) assert(flow.split('\n').includes(h), 'flow.md lacks ' + h);
assert(flow.includes('Can a person find a farm near them in under a minute?'), 'question not written into flow.md');
assert(fs.readFileSync(path.join(root, 'e2e-high-level-flow/find-food/data/data.js'), 'utf8').includes("const NS = 'find-food'"), 'data.js has no own namespace');
const { PROTOTYPES } = new Function(fs.readFileSync(path.join(root, 'showcase/manifest.js'), 'utf8') + '; return { PROTOTYPES }')();
assert(PROTOTYPES.some(p => p.id === 'find-food'), 'manifest has no find-food entry');
assert(PROTOTYPES.some(p => p.id === 'urban-farm'), 'the existing entry was lost');

const before = fs.readFileSync(path.join(root, 'e2e-high-level-flow/find-food/flow.md'), 'utf8');
fs.appendFileSync(path.join(root, 'e2e-high-level-flow/find-food/flow.md'), '\nedited');
r = run('find-food', 'again');
assert.strictEqual(r.status, 1, 'a second run must fail');
assert(fs.readFileSync(path.join(root, 'e2e-high-level-flow/find-food/flow.md'), 'utf8').endsWith('edited'), 'a second run overwrote files');
for (const bad of ['New Proto', '1abc', 'a_b']) assert.strictEqual(run(bad, 'q').status, 1, bad + ' should be rejected');
assert(!exists('e2e-high-level-flow/New Proto'), 'an invalid name created a folder');

// an opportunity journey gets its own folder and keeps the statement
r = run('fit', 'Does it fit?', '--opportunity', 'Consumers need X.', '--who', 'Consumer');
assert.strictEqual(r.status, 0, r.stderr);
assert(exists('opportunity-journeys/fit/flow.md') && !exists('e2e-high-level-flow/fit'), 'wrong folder');
const fit = new Function(fs.readFileSync(path.join(root, 'showcase/manifest.js'), 'utf8') + '; return PROTOTYPES')().find(p => p.id === 'fit');
assert.deepStrictEqual([fit.opportunity, fit.who], ['Consumers need X.', 'Consumer']);
assert.strictEqual(run('fit2', 'q', '--opportunity', 'X').status, 1, '--opportunity without --who must fail');
assert.strictEqual(run('fit', 'q').status, 1, 'an id must be unique across both folders');
console.log('PASS new-prototype');
