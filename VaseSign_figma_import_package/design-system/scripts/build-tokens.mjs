/**
 * VaseSign Design System — token build
 *
 * One source of truth (tokens/vasesign.dtcg.json) fanning out to:
 *   1. figma/vasesign.variables.json  — Tokens Studio / Figma Variables import
 *   2. css/vasesign-tokens.css        — canonical CSS custom properties
 *   3. figma/Tokens-Reference.md      — human-readable token table
 *
 * Run: node design-system/scripts/build-tokens.mjs
 *
 * The two themes (ink = dark default, ivory = light) share one token name set.
 * In Figma that maps to a single collection "VaseSign" with modes Ink | Ivory,
 * which is what makes dark/light swapping work at the frame level.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const SRC = path.join(ROOT, 'tokens/vasesign.dtcg.json');
const dtcg = JSON.parse(fs.readFileSync(SRC, 'utf8'));

const isColor = (v) => /^#|^rgba?\(|^hsl/.test(v);
const isPx = (v) => /^-?\d+(\.\d+)?px$/.test(v);
const isMs = (v) => /^\d+ms$/.test(v);
const isCubic = (v) => /^cubic-bezier/.test(v);

/** DTCG leaf -> Figma variable type + resolved value */
function toFigma(type, leaf) {
  const v = String(leaf.$value ?? leaf.value);
  if (type === 'color') {
    // Figma needs 0-1 floats
    const hex = v.match(/^#([0-9a-f]{6})$/i);
    if (hex) {
      const n = parseInt(hex[1], 16);
      return { type: 'color', value: { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: 1 } };
    }
    const rgba = v.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i);
    if (rgba) {
      return {
        type: 'color',
        value: { r: +rgba[1] / 255, g: +rgba[2] / 255, b: +rgba[3] / 255, a: rgba[4] === undefined ? 1 : +rgba[4] },
      };
    }
    return null;
  }
  if (type === 'spacing' && isPx(v)) return { type: 'spacing', value: parseFloat(v) };
  if (type === 'radius' && isPx(v)) return { type: 'radius', value: parseFloat(v) };
  if (type === 'fontSize' && isPx(v)) return { type: 'fontSize', value: parseFloat(v) };
  if (type === 'duration' && isMs(v)) return { type: 'duration', value: parseFloat(v) };
  if (type === 'string') return { type: 'string', value: v };
  return null;
}

const collections = [];
const cssLines = ['/* VaseSign Design System — generated from tokens/vasesign.dtcg.json. Do not edit by hand. */', ''];
const refRows = [];

/* ---------------------------------------------------------------- primitives */
{
  const vars = [];
  for (const [group, tokens] of Object.entries(dtcg.primitive)) {
    for (const [name, leaf] of Object.entries(tokens)) {
      const f = toFigma('color', leaf);
      if (!f) throw new Error(`bad color ${group}/${name}`);
      vars.push({ name: `${group}/${name}`, type: 'color', value: f.value, description: leaf.$description || '' });
    }
  }
  collections.push({ name: 'VaseSign / Primitives', modes: ['Default'], variables: vars });
  refRows.push(['Primitives', String(vars.length), 'Raw palette. Reference only — never bind a layer to these.']);
  cssLines.push('/* ---- Primitives ---- */', ':root {');
  for (const [group] of Object.entries(dtcg.primitive)) {
    for (const [name, leaf] of Object.entries(dtcg.primitive[group])) {
      cssLines.push(`  --${group}-${name}: ${leaf.$value};`);
    }
  }
  cssLines.push('}', '');
}

/* ------------------------------------------------------------- semantic dual */
{
  const modes = ['Ink', 'Ivory'];
  const vars = [];
  const names = Object.keys(dtcg.semantic.ink);
  for (const name of names) {
    const row = { name: `semantic/${name}`, type: null, values: {} };
    for (const mode of modes) {
      const key = mode.toLowerCase();
      const leaf = dtcg.semantic[key][name];
      if (!leaf) throw new Error(`missing ${key}/${name}`);
      const v = leaf.$value;
      let f;
      if (leaf.$type === 'color' || isColor(v)) f = toFigma('color', leaf);
      else if (leaf.$type === 'dimension') f = toFigma('spacing', leaf);
      else if (leaf.$type === 'string') f = toFigma('string', leaf);
      else if (isPx(v)) f = toFigma('spacing', leaf);
      else f = toFigma('string', leaf);
      if (!f) throw new Error(`cannot type ${key}/${name} = ${v}`);
      row.type = f.type;
      row.values[mode] = f.value;
    }
    vars.push(row);
  }
  collections.push({ name: 'VaseSign', modes, variables: vars });
  refRows.push(['Semantic', String(vars.length), 'Bind every visible layer here. Two modes: Ink (dark) and Ivory (light).']);

  const cssVar = (n) => `--${n}`;
  cssLines.push('/* ---- Semantic: Ink (dark, default) ---- */', ':root {');
  for (const name of names) cssLines.push(`  ${cssVar(name)}: ${dtcg.semantic.ink[name].$value};`);
  cssLines.push('}', '', '/* ---- Semantic: Ivory (light) — add class .theme-ivory ---- */', '.theme-ivory {');
  for (const name of names) cssLines.push(`  ${cssVar(name)}: ${dtcg.semantic.ivory[name].$value};`);
  cssLines.push('}', '');
}

/* --------------------------------------------------------------- type system */
{
  const vars = [];
  const { family, scale } = dtcg.typography;
  for (const [role, leaf] of Object.entries(family)) {
    vars.push({ name: `font/family/${role}`, type: 'string', value: leaf.$value, description: leaf.$description || '' });
  }
  for (const [step, leaf] of Object.entries(scale)) {
    vars.push({ name: `font/size/${step}`, type: 'fontSize', value: parseFloat(leaf.size), description: `line-height ${leaf.lineHeight} · weight ${leaf.weight} · tracking ${leaf.tracking}` });
    vars.push({ name: `font/line/${step}`, type: 'string', value: leaf.lineHeight, description: '' });
    vars.push({ name: `font/track/${step}`, type: 'string', value: leaf.tracking, description: '' });
    vars.push({ name: `font/weight/${step}`, type: 'string', value: String(leaf.weight), description: '' });
  }
  collections.push({ name: 'VaseSign / Type', modes: ['Default'], variables: vars });
  refRows.push(['Typography', String(vars.length), 'Families, sizes, line-heights, tracking and weights.']);

  cssLines.push('/* ---- Typography ---- */', ':root {');
  for (const [role, leaf] of Object.entries(family)) cssLines.push(`  --font-${role}: ${leaf.$value};`);
  for (const [step, leaf] of Object.entries(scale)) {
    cssLines.push(`  --text-${step}: ${leaf.size};`);
    cssLines.push(`  --text-${step}-lh: ${leaf.lineHeight};`);
    cssLines.push(`  --text-${step}-tracking: ${leaf.tracking};`);
    cssLines.push(`  --text-${step}-weight: ${leaf.weight};`);
  }
  cssLines.push('}', '');
}

/* ------------------------------------------------------------ space/radius/etc */
for (const [key, figmaType] of [['spacing', 'spacing'], ['radius', 'radius'], ['layout', 'spacing'], ['elevation', 'string'], ['motion', 'string']]) {
  const group = dtcg[key];
  if (!group) continue;
  const vars = [];
  for (const [name, leaf] of Object.entries(group)) {
    let f;
    if (key === 'spacing' || key === 'radius') f = toFigma(figmaType, leaf);
    else if (key === 'motion' && isMs(leaf.$value)) f = toFigma('duration', leaf);
    else f = { type: 'string', value: leaf.$value };
    if (!f) continue;
    vars.push({ name: `${key}/${name}`, type: f.type, value: f.value, description: leaf.$description || '' });
  }
  collections.push({ name: `VaseSign / ${key[0].toUpperCase()}${key.slice(1)}`, modes: ['Default'], variables: vars });
  refRows.push([key, String(vars.length), '']);
  cssLines.push(`/* ---- ${key} ---- */`, ':root {');
  for (const [name, leaf] of Object.entries(group)) cssLines.push(`  --${key}-${name}: ${leaf.$value};`);
  cssLines.push('}', '');
}

/* --------------------------------------------------------------------- write */
fs.mkdirSync(path.join(ROOT, 'figma'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'css'), { recursive: true });

const figmaOut = {
  $description: 'VaseSign Design System — Figma Variables. Import with Tokens Studio, or paste into a Variables plugin. Semantic collection has Ink/Ivory modes.',
  $version: '1.0.0',
  collections: collections.map((c) => ({
    name: c.name,
    modes: c.modes,
    variables: c.variables.map((v) => {
      if (c.modes.length > 1) {
        return {
          name: v.name,
          type: v.type,
          description: v.description,
          valuesByMode: Object.entries(v.values).reduce((acc, [mode, val]) => {
            acc[mode] = val;
            return acc;
          }, {}),
        };
      }
      return { name: v.name, type: v.type, value: v.value, description: v.description };
    }),
  })),
};
fs.writeFileSync(path.join(ROOT, 'figma/vasesign.variables.json'), JSON.stringify(figmaOut, null, 2));

// Tokens Studio flavour (single collection, $themes style)
const tsOut = {
  global: {
    ...Object.fromEntries(
      Object.entries(dtcg.primitive).map(([g, tokens]) => [
        g,
        Object.fromEntries(Object.entries(tokens).map(([n, l]) => [n, { value: l.$value, type: 'color' }])),
      ])
    ),
  },
  'semantic/ink': Object.fromEntries(Object.entries(dtcg.semantic.ink).map(([n, l]) => [n, { value: l.$value }])),
  'semantic/ivory': Object.fromEntries(Object.entries(dtcg.semantic.ivory).map(([n, l]) => [n, { value: l.$value }])),
};
fs.writeFileSync(path.join(ROOT, 'figma/vasesign.tokens-studio.json'), JSON.stringify(tsOut, null, 2));

fs.writeFileSync(path.join(ROOT, 'css/vasesign-tokens.css'), cssLines.join('\n'));

const table = ['| Group | Variables | Notes |', '| --- | --- | --- |', ...refRows.map((r) => `| ${r[0]} | ${r[1]} | ${r[2]} |`)].join('\n');
const total = collections.reduce((a, c) => a + c.variables.length, 0);
fs.writeFileSync(
  path.join(ROOT, 'figma/Tokens-Reference.md'),
  `# Token reference\n\nGenerated from \`tokens/vasesign.dtcg.json\`.\n\n${collections.length} collections · ${total} variables.\n\n${table}\n`
);


/* ------------------------------------------------------------------ fonts */
// Screens live in screens/, the _ds bundle keeps its woff2 under
// _ds/<hashed>/assets/fonts. Relative ../../ paths inside that folder are
// fragile, so regenerate the @font-face block against ./fonts (copied once).
{
  const dsFontSrc = path.join(ROOT, '..', 'screens', '_ds');
  const hashed = fs.readdirSync(dsFontSrc).find((d) => d.startsWith('vasesign-design-system'));
  const srcFontsDir = path.join(dsFontSrc, hashed, 'assets', 'fonts');
  fs.mkdirSync(path.join(ROOT, 'fonts'), { recursive: true });
  for (const f of fs.readdirSync(srcFontsDir)) fs.copyFileSync(path.join(srcFontsDir, f), path.join(ROOT, 'fonts', f));
  const dsFonts = fs.readdirSync(path.join(ROOT, 'fonts')).filter((f) => f.endsWith('.woff2'));
  const families = [
    ['Fraunces', 'fraunces', [300, 400, 500, 600, 700]],
    ['Plus Jakarta Sans', 'plus-jakarta-sans', [400, 500, 600, 700]],
    ['JetBrains Mono', 'jetbrains-mono', [400, 500, 600, 700]],
    ['Outfit', 'outfit', [400, 500, 600, 700]],
  ];
  const out = ['/* VaseSign Design System — self-hosted faces. Generated. */', ''];
  for (const [family, slug, weights] of families) {
    for (const w of weights) {
      const file = `${slug}-latin-${w}-normal.woff2`;
      if (!dsFonts.includes(file)) continue;
      out.push(`@font-face {`);
      out.push(`  font-family: '${family}';`);
      out.push(`  font-style: normal;`);
      out.push(`  font-weight: ${w};`);
      out.push(`  font-display: swap;`);
      out.push(`  src: url('../fonts/${file}') format('woff2');`);
      out.push(`}`);
    }
  }
  fs.writeFileSync(path.join(ROOT, 'css/fonts.css'), out.join('\n'));
  console.log(`font faces written: ${out.filter((l) => l.startsWith('@font-face')).length}`);
}

console.log(`collections ${collections.length}, variables ${collections.reduce((a, c) => a + c.variables.length, 0)}`);
for (const c of collections) console.log(`  ${c.name} [${c.modes.join(', ')}] — ${c.variables.length}`);
