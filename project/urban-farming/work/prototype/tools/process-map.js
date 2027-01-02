// Usage: node tools/process-map.js <journey id>
// Draws opportunity-journeys/<id>/process-map.html from process-map.json. Edit the JSON, never the HTML.
// JSON: lanes [name], bands [[name, first column, last column]], steps, arrows.
//   step:  { id, lane, col, text, screen?, decision?, key?, assumed? }   lane and col count from 0; screen opens with ?demo unless it has its own ?
//   arrow: [from, to, { label?: 'YES' | 'NO', via?: 'under' | 'over', dx? }]   NO is dashed; via leaves the box downwards or upwards
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), id = process.argv[2];
const { PROTOTYPES } = new Function(fs.readFileSync(path.join(root, 'showcase/manifest.js'), 'utf8') + '; return { PROTOTYPES }')();
const p = PROTOTYPES.find(x => x.id === id && x.opportunity);
if (!p) { console.error(`"${id}" is not an opportunity journey in showcase/manifest.js`); process.exit(1); }
const dir = path.join(root, 'opportunity-journeys', id), { lanes, bands, steps, arrows } = JSON.parse(fs.readFileSync(path.join(dir, 'process-map.json'), 'utf8'));
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const LEFT = 122, TOP = 36, COL = 156, LANE = 136, W = 128, H = 76, FONT = 'font-family="system-ui"';
const width = LEFT + COL * (Math.max(...steps.map(s => s.col)) + 1), height = TOP + LANE * lanes.length;
const at = {};
for (const s of steps) {
  if (at[s.id] || steps.some(o => o !== s && o.lane === s.lane && o.col === s.col)) throw new Error(`step ${s.id}: id or cell used twice`);
  if (s.screen && !fs.existsSync(path.join(dir, 'screens', s.screen.split('?')[0]))) console.warn(`screens/${s.screen} is not built yet`);
  at[s.id] = { x: LEFT + COL * s.col + COL / 2, y: TOP + LANE * s.lane + LANE / 2, ...s };
}
const line = ([from, to, { label, via, dx = 0 } = {}]) => {
  const a = at[from], b = at[to];
  if (!a || !b) throw new Error(`arrow ${from} to ${to}: unknown step`);
  const x = b.x + dx, end = b.y < a.y ? b.y + H / 2 : b.y - H / 2, right = b.x > a.x ? 1 : -1;
  let d, lx, ly;
  if (via) {
    const s = via === 'under' ? 1 : -1, turn = a.y + s * (LANE / 2 - 12);
    d = `M${a.x},${a.y + s * H / 2} L${a.x},${turn} L${x},${turn} L${x},${b.lane === a.lane ? b.y + s * H / 2 : end}`; lx = a.x + 8; ly = a.y + s * (H / 2 + 11) + 4;
  } else if (a.col === b.col) { d = `M${x},${a.y + (b.y > a.y ? 1 : -1) * H / 2} L${x},${end}`; lx = x + 8; ly = a.y + (b.y > a.y ? 1 : -1) * (H / 2 + 14); }
  else if (a.lane === b.lane) { d = `M${a.x + right * W / 2},${a.y} L${b.x - right * W / 2},${b.y}`; lx = a.x + right * (W / 2 + 3) - (right < 0 ? 18 : 0); ly = a.y - 6; }
  else { d = `M${a.x + right * W / 2},${a.y} L${x},${a.y} L${x},${end}`; lx = a.x + W / 2 + 6; ly = a.y - 6; }
  return `<path d="${d}" fill="none" stroke="#4f5d75" stroke-width="1.2"${label === 'NO' ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#pm-a)"/>` +
    (label ? `<text x="${lx}" y="${ly}" ${FONT} font-size="11" font-weight="700" fill="#2d3142">${label}</text>` : '');
};
const box = s => {
  const { x, y } = at[s.id], l = x - W / 2, t = y - H / 2, fill = s.key ? '#f8ebe6' : '#fff';
  const look = `fill="${fill}" stroke="${s.screen ? '#2e6b5a' : '#9aa3ad'}" stroke-width="${s.screen ? 2.5 : 1}"`;
  const shape = s.decision ? `<path d="M${l + 12},${t} L${l + W - 12},${t} L${l + W},${y} L${l + W - 12},${t + H} L${l + 12},${t + H} L${l},${y} Z" ${look}/>` : `<rect x="${l}" y="${t}" width="${W}" height="${H}" rx="6" ${look}/>`;
  const note = s.screen ? '<b style="display:block;font-size:11px;color:#2e6b5a;text-decoration:underline">In the prototype</b>' : s.assumed ? '<i style="display:block;font-size:11px;color:#637381">assumed</i>' : '';
  const body = `${shape}<foreignObject x="${l + 8}" y="${t}" width="${W - 16}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="height:${H}px;display:flex;align-items:center;justify-content:center;text-align:center;font:400 12.5px/1.25 system-ui,sans-serif;color:#2d3142"><span>${esc(s.text)}${note}</span></div></foreignObject>`;
  return s.screen ? `<a href="screens/${s.screen}${s.screen.includes('?') ? '' : '?demo'}" target="_blank" rel="noopener" aria-label="${esc(s.text)}: open the screen">${body}</a>` : body;
};
const title = `${p.name}: process map`, desc = `${lanes.join(', ')}: ${steps.length} steps from "${steps[0].text}" to "${steps[steps.length - 1].text}".`;
const svg = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="group" aria-labelledby="pm-title pm-desc"><title id="pm-title">${esc(title)}</title><desc id="pm-desc">${esc(desc)}</desc>
<defs><marker id="pm-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#4f5d75"/></marker></defs>
${lanes.map((n, i) => `<line x1="0" y1="${TOP + LANE * i}" x2="${width}" y2="${TOP + LANE * i}" stroke="#bfc0c0"/><text x="16" y="${TOP + LANE * i + LANE / 2 + 4}" ${FONT} font-size="13" font-weight="700" fill="#2d3142">${esc(n)}</text>`).join('\n')}
${bands.map(([n, a, b]) => `${a ? `<line x1="${LEFT + COL * a}" y1="0" x2="${LEFT + COL * a}" y2="${height}" stroke="#bfc0c0" stroke-dasharray="2 4"/>` : ''}<text x="${LEFT + COL * (a + b + 1) / 2}" y="23" text-anchor="middle" ${FONT} font-size="12" font-weight="600" fill="#4f5d75">${esc(n)}</text>`).join('\n')}
${arrows.map(line).join('\n')}
${steps.map(box).join('\n')}
</svg>`;
fs.writeFileSync(path.join(dir, 'process-map.html'), `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Urban Farm</title>
<!-- Drawn by tools/process-map.js from process-map.json. Edit the JSON, then run it again. -->
<style>*{box-sizing:border-box}body{margin:0;background:#f4f5f7;color:#212b36;font:15px/1.55 system-ui,sans-serif}main{max-width:1400px;margin:0 auto;padding:32px 20px}
nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center}nav a{display:inline-flex;align-items:center;min-height:44px}a{color:#2e6b5a}h1{margin:8px 0 4px;font-size:32px}p{max-width:75ch;margin:0 0 12px}.muted{color:#637381}
.scroll{overflow-x:auto;background:#f5f5f5;border:1px solid #e4e7eb;border-radius:12px;margin:16px 0}svg{display:block}a:focus-visible,.scroll:focus-visible{outline:3px solid #2e6b5a;outline-offset:2px}
.key{display:flex;flex-wrap:wrap;gap:8px 24px;padding:0;margin:0;list-style:none;font-size:13px}.key i{display:inline-block;width:22px;height:14px;margin-right:8px;vertical-align:-2px;border-radius:3px;background:#fff;border:1px solid #9aa3ad}</style>
<main>
<nav aria-label="Where this comes from"><a href="../../../opportunity-map/opportunity-map.html#${id}" target="_blank" rel="noopener">Opportunity</a><span aria-hidden="true">→</span><strong aria-current="page">Process map</strong><span aria-hidden="true">→</span><a href="screens/${p.start}" target="_blank" rel="noopener">Prototype</a></nav>
<h1>${esc(p.name)}</h1>
<p>${esc(p.opportunity)}</p>
<p class="muted">The whole journey, in the app and outside it. Select a green step to open its screen with sample choices.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Process map, scrolls sideways">
${svg}
</div>
<ul class="key"><li><i style="border:2.5px solid #2e6b5a"></i>In the prototype</li><li><i></i>Not built</li><li><i style="background:#f8ebe6"></i>Key moment</li><li>Six-sided box: a decision</li><li>Dashed line: what happens on NO</li><li><em>assumed</em>: not in the research or the user flow yet</li></ul>
</main></html>
`);
console.log(`opportunity-journeys/${id}/process-map.html: ${steps.length} steps, ${steps.filter(s => s.screen).length} in the prototype`);
