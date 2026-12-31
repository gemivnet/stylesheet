// tokens.json + src/ + components/ -> dist/ (what apps install) and out/project/ (the design system page's files).
import fs from 'node:fs'
import path from 'node:path'
import { root, read, write, tokens, themes, accents, reactSource } from './lib.mjs'

const line = (t, sel, indent = '') => `${indent}${sel} { ${[...tokens.color.tokens, ...tokens.shadow.tokens].map((c) => `--${c.name}: ${c.value[t]};`).join(' ')} }\n`
const flat = ['spacing', 'radius', 'size', 'breakpoint'].flatMap((k) => tokens[k].tokens)
const shared = `:root { ${flat.map((c) => `--${c.name}: ${c.value};`).join(' ')} ${Object.entries(tokens.type.families).map(([k, v]) => `--font-${k}: ${v};`).join(' ')} }\n`
const type = tokens.type.groups.flatMap((g) => g.styles.map((s) => `.${s.name} { font: ${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${g.family}); letter-spacing: ${s.letterSpacing ?? 'normal'}; }\n`)).join('')
const css = [
  `/* Stylesheet ${JSON.parse(read('package.json')).version}: generated from tokens.json by scripts/build.mjs. Do not edit. */\n`, shared,
  '/* No data-theme follows the device; "light" or "dark" fixes it. */\n',
  line('light', ':root, [data-theme="light"]'),
  '@media (prefers-color-scheme: dark) {\n', line('dark', ':root:where(:not([data-theme]))', '  '), '}\n',
  line('dark', '[data-theme="dark"]'), type,
].join('')

// Mixed colors are declared where the accent is, so they follow both. check.mjs tests the same mixes.
const mixes = '--accent-soft: color-mix(in srgb, var(--accent-ink) 12%, var(--surface)); --ground: color-mix(in srgb, var(--accent-ink) 2.5%, var(--page)); --hero-soft: color-mix(in srgb, var(--on-hero) 84%, var(--hero));'
// A Hero changes these for what is in it. --at-* keeps the page's own, for a menu that opens out of the Hero.
const kept = ['ink', 'ink-2', 'muted', 'line', 'line-strong', 'accent', 'on-accent', 'accent-ink', 'accent-soft', 'sunken', 'surface', 'raised']
const keep = kept.map((n) => `--at-${n}: var(--${n});`).join(' ')
const accentCss = `:root, [data-theme] { --raised: var(--surface); }\n:root, [data-theme], [data-accent] { --hero: var(--hero-blue); --on-hero: var(--on-hero-blue); ${mixes} ${keep} }\n` + accents.map((a) => `[data-accent="${a}"] { --accent: var(--accent-${a}); --on-accent: var(--on-accent-${a}); --accent-ink: var(--accent-ink-${a}); --hero: var(--hero-${a}); --on-hero: var(--on-hero-${a}); }\n`).join('') + `[data-theme="dark"] { --raised: color-mix(in srgb, var(--ink) 9%, var(--surface)); }\n@media (prefers-color-scheme: dark) { :root:where(:not([data-theme])) { --raised: color-mix(in srgb, var(--ink) 9%, var(--surface)); } }\n`
const sheet = read('src/sheet.css').replace(/(\/\* accents:start[^\n]*\n)[\s\S]*?(\/\* accents:end \*\/)/, `$1${accentCss}$2`)
const icons = JSON.parse(read('icons/icons.json'))
const js = reactSource()

const meta = JSON.parse(read('components/components.json'))
const names = meta.map((c) => c.name)
write('dist/tokens.css', css)
write('dist/components.css', sheet)
write('dist/stylesheet.css', css + sheet)
write('dist/stylesheet.js', js)
write('dist/react.mjs', `import * as React from 'react'\nconst window = { React };\n${js}\nexport const { ${[...names, 'notify', 'dismiss', 'iconNames'].join(', ')} } = window.Stylesheet\n`)
for (const [n, d] of Object.entries(icons)) write(`icons/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7a7a74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>\n`)

// The design system page
const out = (p, s) => write(`out/project/${p}`, s)
fs.rmSync(path.join(root, 'out'), { recursive: true, force: true })
out('tokens.json', read('tokens.json'))
out('README.md', read('docs/guide.md'))
out('adopting.md', read('docs/adopting.md'))
if (fs.existsSync(path.join(root, 'private/apps.md'))) out('apps.md', read('private/apps.md')) // which app uses what; not in the public repo
out('components/bundle.css', sheet)
out('components/bundle.js', `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'Stylesheet', components: names.map((name) => ({ name })) })} */\n${js}`)
out('components/index.d.ts', read('src/index.d.ts'))
out('components/Cover/preview.html', read('components/Cover.html'))
const examples = read('components/examples.js')
for (const c of meta) {
  out(`components/${c.name}/README.md`, read(`components/${c.name}.md`))
  const body = new RegExp(`// ${c.name}\\n([\\s\\S]*?)\\n// end`).exec(examples)?.[1]
  if (!body) throw new Error(`no example for ${c.name}`)
  out(`components/${c.name}/preview.html`, `<!-- @dsCard group="${c.group}" height=${c.height} width=1080 subtitle="${c.subtitle}" -->
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${c.name}</title></head>
<body>
<div id="root"></div>
<script>
var S = window.Stylesheet, h = React.createElement, useState = React.useState;
function Example() {
${body}
}
ReactDOM.createRoot(document.getElementById('root')).render(h(S.BothModes, { example: Example${c.stacked ? ', stacked: true' : ''} }));
</script>
</body>
</html>
`)
}
console.log(`${names.length} components, ${themes.length} themes, ${accents.length} accents, ${Object.keys(icons).length} icons`)
