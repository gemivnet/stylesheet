// Every component renders the same markup from React (src/sheet.js) and from Svelte (src/svelte).
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { compile } from 'svelte/compiler'
import { load, warnings } from './svelte.mjs'
import { isSnippet } from '../src/svelte/util.js'

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8')
const names = JSON.parse(read('components/components.json')).map((c) => c.name)

/* React, straight from src/ the way scripts/build.mjs joins it, so a stale dist/ cannot pass or fail this */
const shape = read('src/chart.mjs').replace(/export .*\n$/, '')
const js = read('src/sheet.js').replace('/* chart shape (written by scripts/build.mjs) */', () => shape).replace(/\{\} \/\* icons[^*]*\*\//, () => JSON.stringify(JSON.parse(read('icons/icons.json'))))
const window = { React }
new Function('window', 'ResizeObserver', js)(window, class {})
const S = window.Stylesheet, h = React.createElement
const examples = read('components/examples.js')
const example = (name) => {
  const body = new RegExp(`// ${name}\\n([\\s\\S]*?)\\n// end`).exec(examples)
  assert.ok(body, `no React example for ${name}`)
  return new Function('S', 'h', 'React', 'useState', body[1]).bind(null, S, h, React, React.useState)
}

/* the React side of the extra cases in Examples.svelte */
const noop = () => {}
const columns = [{ key: 'name', label: 'Source' }, { key: 'year', label: 'Year', number: true }, { key: 'uses', label: 'Used', number: true }]
const frag = (...k) => () => h(React.Fragment, null, ...k)
const extras = {
  'links and classes': frag(h(S.Button, { href: '/x', variant: 'primary', size: 'xs', className: 'mine' }, 'Go'), h(S.IconButton, { icon: 'plus', label: 'Add', size: 'sm', variant: 'primary', disabled: true }), h(S.ActionBar, { className: 'a' }, 'x'), h(S.Well, { className: 'b' }, 'y')),
  'field kinds': frag(h(S.Field, { label: 'Notes', multiline: true, compact: true, defaultValue: 'two words', placeholder: 'p' }), h(S.Field, { label: 'Kind', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], defaultValue: 'b' }), h(S.Field, { label: 'N', type: 'number', prefix: h(S.Tag, { tone: 'warn' }, 'Check') }), h(S.Checkbox, { value: 'v', name: 'n' }, 'c')),
  'table cells': frag(h(S.DataTable, { columns: [{ key: 'name', label: 'Source', sort: false, render: (r) => h('a', { href: '#r' }, r.name) }, { key: 'year', label: 'Year', render: (r) => r.name.toUpperCase() }, { key: 'none', label: 'None' }], rows: [{ id: 1, name: 'County ledger', year: 1910 }, { id: 2, name: 'Ship list', year: 1907 }] }), h(S.DataTable, { columns, rows: [], empty: 'No sources.' }), h(S.DataTable, { columns, rows: [] })),
  'closed and empty': frag(h(S.Dialog, { title: 't' }, 'body'), h(S.Sheet, { title: 's', onClose: noop }, 'body'), h(S.CommandPalette, { items: [], label: 'Jump', placeholder: 'Where?' }), h(S.Note, null, 'plain'), h(S.Dot, { tone: 'bad', label: 'Down' }), h(S.Icon, { name: 'home' })),
  'other branches': frag(h(S.Menu, { label: 'Row actions', iconOnly: true, icon: 'more', size: 'sm', end: true, items: [{ label: 'Open', sub: 'O', disabled: true }] }), h(S.Popover, { label: 'P', variant: 'ghost', size: 'sm', end: true }, 'hidden'), h(S.Panel, { title: 'Open', folds: true, defaultOpen: true }, 'in'), h(S.Combobox, { label: 'Who', options: ['a'], hint: 'Pick', placeholder: 'Type', disabled: true }), h(S.FileDrop, { accept: '.pdf', multiple: true, disabled: true }, 'Drop the scan'), h(S.LineChart, { label: 'gaps', labels: ['a', 'b', 'c'], fit: true, series: [{ label: 'x', values: [5, null, 9], color: 'pink' }] }), h(S.Meter, { label: 'm', value: 0, max: 10 }), h(S.SplitBar, { parts: [{ label: 'a', value: 1, color: 'red' }, { label: 'z', value: 0 }], format: (n) => n + ' h' })),
}

/* One form for both: comments out, attributes sorted, `x` = `x=""`, `<a/>` = `<a></a>`, entities decoded, runs of
   whitespace made one space, and generated ids renamed in order of appearance (so references still have to match). */
const VOID = new Set(['input', 'br', 'img', 'hr', 'meta', 'link'])
const IDS = new Set(['id', 'for', 'aria-controls', 'aria-labelledby', 'aria-describedby', 'aria-activedescendant'])
const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
const decode = (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(Number('0' + e.slice(1))) : (ENTITY[e] ?? m)))
function normalize(html) {
  const ids = new Map()
  const rename = (v) => v.replace(/_R_[0-9a-zA-Z]*_|^[sc]\d+_/g, (id) => { if (!ids.has(id)) ids.set(id, `ID${ids.size}.`); return ids.get(id) })
  const out = []
  let text = ''
  const flush = () => { if (text) out.push('"' + decode(text).replace(/[ \t\r\n]+/g, ' ') + '"'); text = '' }
  for (const [token, close, tag, attrs, self] of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=/>]+(?:="[^"]*")?)*)\s*(\/?)>|[^<]+/g)) {
    if (!tag) { text += token; continue }
    flush()
    if (close) { out.push(`</${tag}>`); continue }
    const list = [...attrs.matchAll(/([^\s=/>]+)(?:="([^"]*)")?/g)].map(([, key, value = '']) => {
      const k = key === 'viewBox' ? key : key.toLowerCase()
      return [k, IDS.has(k) ? rename(decode(value)) : decode(value)]
    }).sort((a, b) => (a[0] < b[0] ? -1 : 1))
    out.push(`<${tag}${list.map(([k, v]) => ` ${k}=${JSON.stringify(v)}`).join('')}>`)
    if (self && !VOID.has(tag)) out.push(`</${tag}>`)
  }
  flush()
  return out.join('\n')
}

const svelte = await load(`
  export { default as Examples } from './Examples.svelte'
  export * as library from '../src/svelte/index.js'
  export { render } from 'svelte/server'
`)
const fromSvelte = (name) => normalize(svelte.render(svelte.Examples, { props: { name } }).body)

test('every component has a Svelte file and an export', () => {
  for (const name of names) {
    assert.ok(fs.existsSync(new URL(`../src/svelte/${name}.svelte`, import.meta.url)), `src/svelte/${name}.svelte is missing`)
    assert.equal(typeof svelte.library[name], 'function', `index.js does not export ${name}`)
    assert.match(read('src/svelte/index.d.ts'), new RegExp(`const ${name}: Component<`), `index.d.ts does not declare ${name}`)
  }
  assert.equal(typeof svelte.library.notify, 'function')
  assert.equal(typeof svelte.library.dismiss, 'function')
})

for (const name of names) {
  test(name, () => {
    const got = fromSvelte(name)
    assert.ok(got, `no Svelte example for ${name} in Examples.svelte`)
    assert.equal(got, normalize(renderToStaticMarkup(h(example(name)))))
  })
}

for (const [name, Example] of Object.entries(extras)) {
  test(name, () => assert.equal(fromSvelte(name), normalize(renderToStaticMarkup(h(Example)))))
}

test('the server render compiles without warnings', () => assert.deepEqual(warnings, []))

/* DataTable tells a snippet from a string function by its parameters: check what the client compiler makes */
test('a column render is told apart in the browser build', () => {
  const source = '{#snippet cell(row)}<b>{row.name}</b>{/snippet}'
  for (const dev of [false, true]) {
    for (const generate of ['client', 'server']) {
      const code = compile(source, { generate, dev }).js.code
      const snippet = new Function('$', '_unknown_', code.replace(/^import .*$/gm, '').replace(/export default [\s\S]*$/, '') + '\nreturn cell')(new Proxy({}, { get: () => (a, b) => (typeof b === 'function' ? (node, ...args) => b(node, ...args) : () => {}) }), {})
      assert.ok(isSnippet(snippet), `${generate} dev=${dev}: ${snippet}`)
    }
  }
  for (const f of [(r) => r.name, (row) => [row.a, row.b].join(', '), function (r) { return String(r) }]) assert.equal(isSnippet(f), false, String(f))
  assert.equal(isSnippet((r) => Math.max(r.a, r.b)), false)
})
