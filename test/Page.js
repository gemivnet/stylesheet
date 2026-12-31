// The page browser.mjs drives; Page.svelte is the same page in Svelte.
import * as React from 'react'
import { createRoot } from 'react-dom/client'
import * as S from '../dist/react.mjs'
const h = React.createElement, useState = React.useState
const people = Array.from({ length: 80 }, (_, i) => ({ value: 'p' + i, label: 'Person ' + i }))
const links = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'].map((l, i) => ({ label: 'Section ' + l, href: '#' + i, current: !i }))
function Page() {
  const [log, setLog] = useState(''), [person, setPerson] = useState('p3'), [dlg, setDlg] = useState(false), [pal, setPal] = useState(false), [mounted, setMounted] = useState(true), [sheet, setSheet] = useState(false), [nav, setNav] = useState('')
  const say = (t) => setLog((l) => l + t + ',')
  const items = [{ label: 'one', onSelect: () => say('one') }, { label: 'one', disabled: true }, { label: 'two', onSelect: () => say('two') }]
  return h(React.Fragment, null,
    h(S.NavBar, { name: 'Test app', nav: links, onSelect: (n) => setNav(n.label) }, h(S.Button, { id: 'barbtn' }, 'New')),
    h('p', { id: 'log' }, log), h('p', { id: 'person' }, person), h('p', { id: 'nav' }, nav),
    h(S.Hero, { label: 'Figure', value: '12' }, h('div', { id: 'inhero' }, h(S.Button, null, 'Quiet'), h(S.Button, { variant: 'primary' }, 'Primary'), h(S.Button, { variant: 'delete' }, 'Delete'), h(S.Segmented, { label: 'View', options: ['a', 'b'], value: 'a' }), h(S.Chip, { on: true }, 'Chip'), h(S.Menu, { label: 'Hero menu', items }))),
    h('div', { id: 'table', style: { height: 120, overflow: 'auto' } }, h(S.DataTable, { columns: [{ key: 'id', label: 'Id' }, { key: 'menu', label: 'Menu', sort: false, render: (r) => h(S.Menu, { label: 'Row ' + r.id, iconOnly: true, icon: 'more', end: true, items }) }], rows: [{ id: 1 }, { id: 1 }, { id: 2 }] })),
    h('div', { style: { textAlign: 'right' } }, h(S.Popover, { label: 'Edge' }, h('p', { style: { width: 300 } }, 'Wide words'), h(S.Combobox, { label: 'Inner', options: people, value: 'p1' }))),
    h(S.Tooltip, { text: 'A long enough explanation to reach past the edge of a narrow screen' }, h('button', { id: 'tipped' }, 'Tip')),
    h('div', { id: 'confirmbox' }, h(S.Confirm, { question: 'Delete it?', action: 'Yes', onConfirm: () => say('gone') }, 'Remove')),
    h('button', { id: 'opendlg', onClick: () => setDlg(true) }, 'dlg'), h('button', { id: 'openpal', onClick: () => setPal(true) }, 'pal'), h('button', { id: 'opensheet', onClick: () => setSheet(true) }, 'sheet'),
    mounted && h(S.Dialog, { title: 'Ask', open: dlg, onClose: () => { setDlg(false); say('dlgclosed') }, closeOutside: true }, h(S.Menu, { label: 'In dialog', items }), h(S.Combobox, { label: 'Who', options: people, value: person, onChange: setPerson }), h('button', { id: 'unmount', onClick: () => setMounted(false) }, 'unmount'), h('button', { id: 'err', onClick: () => S.notify('Broken', { tone: 'bad' }) }, 'err')),
    h(S.CommandPalette, { open: pal, onClose: () => setPal(false), items: [{ label: 'Go to tip', onSelect: () => document.getElementById('tipped').focus() }] }),
    h(S.Sheet, { title: 'Side', open: sheet, onClose: () => setSheet(false) }, h(S.Combobox, { label: 'Sheet who', options: people })),
    h(S.FileDrop, { accept: '.pdf', multiple: true, onFiles: (f) => say(f.map((x) => x.name).join('+')) }),
    h('div', { style: { height: 900 } }), h('div', { style: { textAlign: 'right' } }, h(S.Menu, { label: 'Low', items })),
    h(S.BottomBar, { nav: links.slice(0, 3) }), h(S.Notes))
}
export const mount = (el) => createRoot(el).render(h(Page))
