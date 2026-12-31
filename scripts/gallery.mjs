// Every part on one page, in light and dark, as plain HTML: docs/gallery.html. Needs `npm install`.
import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { read, write } from './lib.mjs'
const window = { React }
globalThis.document ??= undefined
new Function('window', 'ResizeObserver', read('dist/stylesheet.js'))(window, class {})
const S = window.Stylesheet, h = React.createElement
const meta = JSON.parse(read('components/components.json')), examples = read('components/examples.js')
export const example = (name) => new Function('S', 'h', 'React', 'useState', new RegExp(`// ${name}\\n([\\s\\S]*?)\\n// end`).exec(examples)[1]).bind(null, S, h, React, React.useState)
const half = (theme, accent) => `<div data-theme="${theme}" data-accent="${accent}" class="half">${meta.map((c) => `<section id="${theme}-${c.name}"><h2 class="name">${c.name}<span>${c.subtitle}</span></h2>${renderToStaticMarkup(h(example(c.name)))}</section>`).join('\n')}</div>`
if (process.argv[1].endsWith('gallery.mjs')) {
  write('docs/gallery.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Stylesheet gallery</title>
<link rel="stylesheet" href="../dist/stylesheet.css">
<style>.both { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); } .half { min-width: 0; padding: 24px; } .half > section { margin-bottom: 36px; } .name { margin: 0 0 10px; font-size: 13px; font-weight: 600; color: var(--muted); } .name span { margin-left: 8px; font-weight: 400; } .ss-shell-in { min-height: 0 !important; } .ss-side { position: static !important; }</style>
</head>
<body><div class="both">${half('light', 'blue')}${half('dark', 'coral')}</div></body>
</html>
`)
  console.log(`${meta.length} parts in docs/gallery.html`)
}
