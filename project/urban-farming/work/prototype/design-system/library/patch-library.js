// Run after every re-export of the library: node design-system/library/patch-library.js
// Turns fixed sample content into optional props. Without the props the components draw as before.
const fs = require('fs');
const file = __dirname + '/vendor/ds-bundle.js', MARK = '/* patched:urban-farm */';
let src = fs.readFileSync(file, 'utf8');
if (src.includes(MARK)) { console.log('already patched'); process.exit(0); }

function patch(name, edits) {
  const start = src.indexOf(`\nfunction ${name}(`), end = src.indexOf(`Object.assign(__ds_scope, {`, start);
  if (start < 0 || end < 0) throw new Error(name + ' not found');
  let body = src.slice(start, end);
  for (const [find, put, times] of edits) {
    const n = (body.match(find) || []).length;
    if (n !== times) throw new Error(`${name}: expected ${times} of ${find}, found ${n}; the library changed`);
    body = body.replace(find, put);
  }
  src = src.slice(0, start) + body + src.slice(end);
}

patch('HorizontalItem', [
  [/subheading: false,(?=\s*showTrailing: false,\s*text1: "(?:Title|Label)")/g, 'subheading: !!props.detail,\n    style: props.detail ? { height: "auto" } : undefined,', 2],
  [/props\.image && /g, 'props.media, !props.media && props.image && ', 2],
  [/text1: "Title"/g, 'text1: props.title ?? "Title"', 2],
  [/text2: (?="The Neighborhood Box)/g, 'text2: props.detail ?? ', 2],
  [/text1: "Content goes here"/g, 'text1: props.description ?? "Content goes here"', 2],
  [/property1: "price only"/g, 'property1: "price only",\n    text1: props.price', 2],
]);
patch('HorizontalCard', [
  [/subheading: false,(?=\s*showTrailing: false,\s*text1: "(?:Title|Label)")/g, 'subheading: !!props.detail,\n    style: props.detail ? { height: "auto" } : undefined,', 1],
  [/(\.\.\.props\.style\s*\}\s*\}, )(?=\/\*#__PURE__\*\/React\.createElement\("div")/g, '$1props.media, !props.media && ', 2],
  [/text1: "Label"/g, 'text1: props.title ?? "Label"', 1],
  [/\}, "Label"\)/g, '}, props.title ?? "Label")', 1],
  [/text2: (?="The Neighborhood Box)/g, 'text2: props.detail ?? ', 1],
  [/text1: "Content goes here"/g, 'text1: props.description ?? "Content goes here"', 1],
  [/\}, "Content goes here"\)/g, '}, props.description ?? "Content goes here")', 1],
  [/\}, "Metadata"\)/g, '}, props.meta ?? "Metadata")', 2],
  [/\}, "Button"\)/g, '}, props.buttonText ?? "Button")', 2],
]);
patch('ActionBottomBar', [
  [/"\+ €10,00"/g, 'props.extra ?? "+ €10,00"', 1],
  [/\/\*#__PURE__\*\/React\.createElement\("span", (?=\{(?:(?!React\.createElement)[\s\S])*?\}, "\(Including ")/g, 'props.extra !== "" && $&', 1],
]);
// CardSlider draws the same card three times; let `items` replace the three slots.
{
  const start = src.indexOf('\nfunction CardSlider('), end = src.indexOf('Object.assign(__ds_scope, {', start);
  const body = src.slice(start, end);
  const first = body.search(/\/\*#__PURE__\*\/React\.createElement\("div", \{\s*style: \{\s*position: "relative",\s*flexShrink: 0\s*\}/);
  const tail = body.search(/\}\)\)\)\);\s*\}\s*$/);
  if (first < 0 || tail < first) throw new Error('CardSlider: the library changed');
  const last = tail + 3;
  src = src.slice(0, start) + body.slice(0, first) + '...(props.items ?? [' + body.slice(first, last) + '])' + body.slice(last) + src.slice(end);
}
// Keep the first line (the bundle's manifest comment) in place.
src = src.replace('\n', '\n' + MARK + '\n');
new Function(src); // refuse to write a file that does not parse
fs.writeFileSync(file, src);
console.log('patched');
