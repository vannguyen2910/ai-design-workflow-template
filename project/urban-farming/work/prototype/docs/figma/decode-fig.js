// Prints one Figma frame's text and component instances, read from assets/Urban Farm.fig.
// Run: npm install kiwi-schema (in any temp folder), then
//   NODE_PATH=<that folder>/node_modules node docs/figma/decode-fig.js "Your Cart"
// With no frame name it lists the frames in the "Main template" section.
// The .fig is a zip; canvas.fig = "fig-kiwi", version, then a raw-deflate schema chunk and a zstd data chunk.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), { execFileSync } = require('child_process');
const kiwi = require('kiwi-schema');

const fig = path.join(__dirname, '..', '..', 'assets', 'Urban Farm.fig');
const canvas = execFileSync('unzip', ['-p', fig, 'canvas.fig'], { maxBuffer: 1 << 30 });
if (canvas.toString('latin1', 0, 8) !== 'fig-kiwi') throw new Error('not a fig-kiwi canvas');
const chunks = [];
for (let off = 12; off + 4 <= canvas.length;) { const len = canvas.readUInt32LE(off); chunks.push(canvas.subarray(off + 4, off + 4 + len)); off += 4 + len; }
const schema = kiwi.compileSchema(kiwi.decodeBinarySchema(zlib.inflateRawSync(chunks[0])));
const nodes = schema.decodeMessage(zlib.zstdDecompressSync(chunks[1])).nodeChanges;

const id = g => g && `${g.sessionID}:${g.localID}`;
const byId = new Map(nodes.map(n => [id(n.guid), n]));
const kids = new Map();
for (const n of nodes) if (n.parentIndex) { const p = id(n.parentIndex.guid); (kids.get(p) || kids.set(p, []).get(p)).push(n); }
// Figma orders siblings by a position string
const children = n => (kids.get(id(n.guid)) || []).sort((a, b) => (a.parentIndex.position < b.parentIndex.position ? -1 : 1));

const section = nodes.find(n => n.type === 'SECTION' && n.name === 'Main template');
const want = process.argv[2];
if (!want) { for (const f of children(section)) console.log(f.name); process.exit(0); }
const frame = children(section).find(f => f.name === want);
if (!frame) { console.error(`No frame "${want}". Run with no argument to list them.`); process.exit(1); }

const walk = (n, depth) => {
  const pad = '  '.repeat(depth);
  if (n.visible === false) return;
  if (n.type === 'TEXT' && n.textData) console.log(`${pad}"${n.textData.characters.replace(/\n/g, ' / ')}"`);
  else if (n.type === 'INSTANCE') {
    const master = n.symbolData && byId.get(id(n.symbolData.symbolID));
    const set = master && master.parentIndex && byId.get(id(master.parentIndex.guid));
    const name = !master ? n.name : set && set.type !== 'CANVAS' && /=/.test(master.name) ? `${set.name} (${master.name})` : master.name;
    // text inside an instance lives in its overrides, not in child nodes
    const texts = ((n.symbolData && n.symbolData.symbolOverrides) || []).filter(o => o.textData).map(o => `"${o.textData.characters.replace(/\n/g, ' / ')}"`);
    console.log(`${pad}[${name}]${texts.length ? ' ' + texts.join(' ') : ''}`);
  }
  for (const c of children(n)) walk(c, depth + (n.type === 'INSTANCE' ? 1 : 0));
};
walk(frame, 0);
