import * as React from 'react'
const window = { React };
/* Thin React wrappers over the classes in sheet.css. Classic script: reads window.React, sets window.Stylesheet.
   Apps that do not use React copy the markup these produce; each component's README shows it. */
(function () {
  'use strict'
  var R = window.React, h = R.createElement
  var ICONS = {"home":"M3 10.5 12 3l9 7.5M5.5 9v11h13V9","food":"M6 3v8a2 2 0 0 0 2 2v8M6 3v5M9 3v5M17.5 3c-1.5 0-2.5 2-2.5 5s1 4 2.5 4v9","weight":"M5 9h14l1.5 11H3.5L5 9Zm4-1a3 3 0 0 1 6 0","activity":"M3 12h4l2.5-7 5 14 2.5-7H21","more":"M5 12h.01M12 12h.01M19 12h.01","plus":"M12 5v14M5 12h14","check":"M5 12.5 10 17l9-10","chevL":"M14 6l-6 6 6 6","chevR":"M10 6l6 6-6 6","chevD":"M6 10l6 6 6-6","search":"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4","camera":"M4 8h3l1.5-2h7L17 8h3v11H4Zm8 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z","flame":"M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-.7-.2-1.3-.5-1.8C16 10 17 12 17 14.5a5 5 0 0 1-10 0C7 10 11 8 12 3Z","link":"M9 14a4 4 0 0 0 5.5.3l2.7-2.7a4 4 0 0 0-5.6-5.6L10 7.5M15 10a4 4 0 0 0-5.5-.3L6.8 12.4a4 4 0 0 0 5.6 5.6L14 16.5","star":"M12 4l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5L7.5 17.6l1-5L4.8 9.2l5-.6Z","bell":"M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0","edit":"M5 19h3l9-9-3-3-9 9v3ZM14 7l3 3","trend":"M3 17l5-5 4 3 7-8M21 4h-4M21 4v4","walk":"M13 4a1.6 1.6 0 1 0 0-.1ZM11 9l3 2 1 4M8 21l3-6-2-5-3 3M15 13l3 2","gear":"M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM12 3l1 2.5 2.6-.8.6 2.7 2.6 1-1 2.6 1 2.6-2.6 1-.6 2.7-2.6-.8L12 21l-1-2.5-2.6.8-.6-2.7-2.6-1 1-2.6-1-2.6 2.6-1 .6-2.7 2.6.8L12 3Z","info":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5M12 7.5h.01","drop":"M12 3c3.5 4.5 6 7.6 6 10.5a6 6 0 0 1-12 0C6 10.6 8.5 7.5 12 3Z","close":"M6 6l12 12M18 6 6 18","chevU":"M6 14l6-6 6 6","menu":"M4 6h16M4 12h16M4 18h16","external":"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6","warning":"M12 4l9 16H3ZM12 10v4M12 17h.01","copy":"M9 9h11v11H9ZM5 15H4V4h11v1","trash":"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5","mic":"M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6","download":"M12 4v11M7 10l5 5 5-5M5 20h14","upload":"M12 15V4M7 9l5-5 5 5M5 20h14","refresh":"M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5","book":"M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5ZM12 6.5v13","speaker":"M4 9.5v5h3.5L12 18V6L7.5 9.5H4ZM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10","heart":"M12 20C6 15.5 3.5 12.5 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 3.5-2.5 6.5-8.5 11Z"}
  var cx = function () { return Array.prototype.filter.call(arguments, Boolean).join(' ') }
  var rest = function (p, own) { var o = {}; for (var k in p) if (own.indexOf(k) < 0) o[k] = p[k]; return o }
  // What the parts do, with no framework: where a box that opens goes, when it closes, notes, files, row keys.
// sheet.js and the Svelte parts both use it.
/* Keeps an open box beside its anchor and on the screen, in the top layer, so no card or table cuts it off.
   Without a script the box hangs under its button by CSS alone. Returns the cleanup. */
function floatBox(box, anchor, end, wide) {
  var s = box.style, top = !!box.showPopover
  var put = function () {
    var a = anchor.getBoundingClientRect(), W = document.documentElement.clientWidth, H = innerHeight, at = box.scrollTop
    s.maxHeight = ''
    s.minWidth = Math.min(a.width, W - 16) + 'px'
    if (wide) s.width = a.width + 'px'
    var below = H - a.bottom - 14, above = a.top - 14, up = box.offsetHeight > below && above > below
    s.maxHeight = Math.min(420, Math.max(96, up ? above : below)) + 'px'
    s.left = Math.max(8, Math.min(W - box.offsetWidth - 8, end ? a.right - box.offsetWidth : a.left)) + 'px'
    s.top = (up ? a.top - 6 - box.offsetHeight : a.bottom + 6) + 'px'
    box.scrollTop = at
  }
  var moved = function (e) { if (!box.contains(e.target)) put() }
  if (top) { box.setAttribute('popover', 'manual'); box.showPopover() }
  s.position = 'fixed'; s.right = s.bottom = 'auto'
  put()
  var o = new ResizeObserver(put); o.observe(box); o.observe(anchor)
  addEventListener('scroll', moved, true); addEventListener('resize', put)
  return function () {
    o.disconnect(); removeEventListener('scroll', moved, true); removeEventListener('resize', put)
    if (top) { if (box.matches(':popover-open')) box.hidePopover(); box.removeAttribute('popover') }
    s.cssText = ''
  }
}
/* Closes on a press outside, on focus leaving, and on Escape, which gives focus back to the button and goes no further:
   a dialog around it stays open. The innermost open box answers first. Returns the cleanup. */
function closeBox(root, button, close) {
  var out = function (e) { if (!root.contains(e.target)) close() }
  var esc = function (e) {
    if (e.key !== 'Escape' || root.querySelector(':scope .ss-pop-box .ss-pop-box:not([hidden])')) return
    e.preventDefault(); e.stopPropagation(); close(); button.focus()
  }
  document.addEventListener('pointerdown', out); document.addEventListener('focusin', out); document.addEventListener('keydown', esc, true)
  return function () { document.removeEventListener('pointerdown', out); document.removeEventListener('focusin', out); document.removeEventListener('keydown', esc, true) }
}
/* A tooltip: named on the control itself, shown over everything and inside the screen. */
function describe(root, id) { (root.querySelector('a, button, input, select, textarea, [tabindex]') || root).setAttribute('aria-describedby', id) }
function tipOn(root) {
  var t = root.lastElementChild, s = t.style, a = root.getBoundingClientRect(), W = document.documentElement.clientWidth
  if (!t.showPopover) return
  t.setAttribute('popover', 'manual')
  if (!t.matches(':popover-open')) t.showPopover()
  s.position = 'fixed'; s.transform = 'none'; s.right = s.bottom = 'auto'
  s.left = Math.max(8, Math.min(W - t.offsetWidth - 8, a.left + (a.width - t.offsetWidth) / 2)) + 'px'
  s.top = (a.top - t.offsetHeight < 14 ? a.bottom + 6 : a.top - 6 - t.offsetHeight) + 'px'
}
function tipOff(root) {
  var t = root.lastElementChild
  if (t.showPopover && t.matches(':popover-open')) t.hidePopover()
  t.removeAttribute('popover'); t.style.cssText = ''
}
/* Adds a note. The same words again replace the note that said them. Three at most, but an error is never pushed out by another note. */
function addNote(list, note) {
  list = list.filter(function (n) { return typeof n.text !== 'string' || n.text !== note.text || n.tone !== note.tone || n.onUndo || note.onUndo }).concat(note)
  while (list.length > 3) {
    var i = list.findIndex(function (n) { return n.tone !== 'bad' })
    if (i < 0 || i === list.length - 1) break
    list.splice(i, 1)
  }
  return list
}
/* Confirm: the question takes the focus, on Cancel; the answer gives it back, unless the answer moved it on. */
function askFocus(id, asking) {
  var el = document.getElementById(id), at = document.activeElement
  if (el && (!at || at === document.body)) (asking ? el.lastElementChild : el).focus()
}
/* Puts the notes over everything. While a modal dialog is open they live inside it: the rest of the page takes no press. */
function liftNotes(el, home, newest) {
  if (!el || !el.showPopover) return
  var host = home, all = document.querySelectorAll('dialog[open]')
  for (var i = 0; i < all.length; i++) if (all[i].matches(':modal')) host = all[i]
  var fresh = newest > (el.ssNewest || 0) || el.parentNode !== host || !el.isConnected
  el.ssNewest = Math.max(newest, el.ssNewest || 0)
  if (el.parentNode !== host) {
    host.appendChild(el)
    if (host !== home) host.addEventListener('close', function () { liftNotes(el, home, 0) }, { once: true })
  }
  el.setAttribute('popover', 'manual')
  if (!el.children.length) { if (el.matches(':popover-open')) el.hidePopover(); return }
  if (fresh && el.matches(':popover-open')) el.hidePopover()
  if (!el.matches(':popover-open')) el.showPopover()
}
/* A press on a dialog's backdrop. The backdrop and the dialog's own padding both have the dialog as target. */
function pressedOutside(e, d) {
  var r = d.getBoundingClientRect()
  return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
}
/* A plain press on a link: not one that opens a new tab or window. */
function plainPress(e) { return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) }
/* One key a row, also when two rows share an id. */
function rowKeys(rows) {
  var seen = {}
  return rows.map(function (r, i) { var k = r.id != null ? 'r' + r.id : 'i' + i; while (seen[k]) k += "'"; seen[k] = true; return k })
}
/* The same rule as <input accept>, for files that are dropped. */
function accepts(file, accept) {
  return !accept || accept.toLowerCase().split(',').some(function (a) {
    a = a.trim()
    return a[0] === '.' ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a
  })
}

  var TONE_ICON = { good: 'check', warn: 'bell', bad: 'close', info: 'info' }

  function Icon(p) {
    var size = p.size || 18
    return h('svg', { className: 'ss-icon', width: size, height: size, viewBox: '0 0 24 24', role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true }, h('path', { d: ICONS[p.name] }))
  }

  function Button(p) {
    var v = p.variant || 'quiet'
    var a = Object.assign({ type: p.href ? undefined : 'button' }, rest(p, ['variant', 'size', 'icon', 'className', 'children']))
    a.className = cx('ss-btn', v !== 'quiet' && 'ss-btn-' + v, p.size === 'sm' && 'ss-btn-sm', p.size === 'xs' && 'ss-btn-xs', p.className)
    return h(p.href ? 'a' : 'button', a, p.icon && h(Icon, { name: p.icon }), p.children)
  }

  function IconButton(p) {
    var a = Object.assign({ type: 'button', 'aria-label': p.label, title: p.label }, rest(p, ['label', 'icon', 'variant', 'size', 'className']))
    a.className = cx('ss-btn ss-btn-icon', p.variant && 'ss-btn-' + p.variant, p.size && 'ss-btn-' + p.size, p.className)
    return h('button', a, h(Icon, { name: p.icon }))
  }

  function Confirm(p) {
    var s = R.useState(!!p.defaultAsking), asking = s[0], set = s[1], id = R.useId(), was = R.useRef(asking)
    R.useEffect(function () { if (was.current !== asking) { was.current = asking; askFocus(id, asking) } }, [asking])
    if (!asking) return h(Button, { id: id, variant: 'danger', className: p.icon && !p.children ? 'ss-btn-icon' : undefined, size: p.size, icon: p.icon, disabled: p.disabled, 'aria-label': p.label, onClick: function () { set(true) } }, p.children)
    return h('span', { className: 'ss-confirm', role: 'group', id: id, 'aria-labelledby': id + 'q' }, h('span', { id: id + 'q' }, p.question),
      h(Button, { variant: 'delete', size: p.size, onClick: function () { set(false); if (p.onConfirm) p.onConfirm() } }, p.action),
      h(Button, { size: p.size, onClick: function () { set(false) } }, 'Cancel'))
  }

  var opt = function (o) { return typeof o === 'string' ? { value: o, label: o } : o }
  function Segmented(p) {
    return h('div', { className: 'ss-seg', role: 'group', 'aria-label': p.label }, p.options.map(opt).map(function (o) {
      return h('button', { key: o.value, type: 'button', 'aria-pressed': o.value === p.value, onClick: function () { if (p.onChange) p.onChange(o.value) } }, o.label)
    }))
  }

  function Chip(p) {
    return h('button', { type: 'button', className: 'ss-chip', 'aria-pressed': !!p.on, onClick: function () { if (p.onChange) p.onChange(!p.on) } }, p.on && h(Icon, { name: 'check', size: 14 }), p.children)
  }

  function Field(p) {
    var id = R.useId(), control = p.options ? 'select' : p.multiline ? 'textarea' : 'input'
    var a = rest(p, ['label', 'hint', 'error', 'prefix', 'suffix', 'options', 'multiline', 'compact', 'className'])
    a.id = id; a.className = cx('ss-input', p.compact && 'ss-input-sm', p.className)
    if (p.error) a['aria-invalid'] = true
    if (p.error || p.hint) a['aria-describedby'] = id + 'd'
    var el = h(control, a, p.options && p.options.map(opt).map(function (o) { return h('option', { key: o.value, value: o.value }, o.label) }))
    if (p.prefix || p.suffix) el = h('span', { className: 'ss-unit' }, p.prefix, el, p.suffix)
    return h('div', { className: 'ss-field' }, h('label', { className: 'ss-label', htmlFor: id }, p.label), el,
      p.error ? h('p', { className: 'ss-error', id: id + 'd', role: 'alert' }, h(Icon, { name: 'info', size: 15 }), h('span', null, p.error)) : p.hint && h('p', { className: 'ss-hint', id: id + 'd' }, p.hint))
  }

  function Checkbox(p) {
    return h('label', { className: 'ss-check' }, h('input', Object.assign({ type: 'checkbox' }, rest(p, ['children']))), h('span', null, p.children))
  }

  function Switch(p) {
    return h('label', { className: 'ss-switch' }, h('input', Object.assign({ type: 'checkbox', role: 'switch' }, rest(p, ['children']))), h('span', null, p.children))
  }

  function Panel(p) {
    var title = p.title && h('h2', { className: 'ss-panel-title' }, p.title, p.count != null && h('span', { className: 'ss-count' }, p.count))
    if (p.folds) return h('section', { className: 'ss-panel' }, h('details', { open: p.defaultOpen }, h('summary', null, h(Icon, { name: 'chevR', size: 16 }), title), p.children))
    return h('section', { className: 'ss-panel' }, (title || p.actions) && h('div', { className: 'ss-panel-head' }, title, p.actions && h('div', { className: 'ss-row' }, p.actions)), p.children)
  }

  function PageHeader(p) {
    return h('header', { className: 'ss-pagehead' }, h('div', null, h('h1', null, p.title), p.children && h('div', { className: 'ss-said' }, p.children)), p.actions && h('div', { className: 'ss-row' }, p.actions))
  }

  function Tabs(p) {
    return h('nav', { className: 'ss-tabs', 'aria-label': p.label || 'Sections' }, p.tabs.map(function (t) {
      return h('a', { key: t.href, href: t.href, 'aria-current': t.current ? 'page' : undefined, onClick: p.onSelect && function (e) { if (plainPress(e)) { e.preventDefault(); p.onSelect(t) } } }, t.label, t.count != null && h('span', { className: 'ss-count' }, t.count))
    }))
  }

  function AppShell(p) {
    var s = R.useState(false), open = s[0], set = s[1]
    return h('div', { className: 'ss-shell' }, h('div', { className: 'ss-shell-in', style: p.minHeight ? { minHeight: p.minHeight } : undefined },
      h('aside', { className: 'ss-side', 'data-open': open ? '' : undefined },
        h('div', { className: 'ss-side-top' }, h('a', { className: 'ss-brand', href: p.home || '#' }, p.logo, p.name),
          h('button', { type: 'button', className: 'ss-btn ss-menu-btn', 'aria-expanded': open, onClick: function () { set(!open) } }, 'Menu')),
        h('nav', { className: 'ss-nav', 'aria-label': 'Main' }, p.nav.map(function (n, i) {
          return h('a', { key: i, href: n.href, onClick: p.onSelect && function (e) { if (plainPress(e)) { e.preventDefault(); p.onSelect(n); set(false) } }, 'aria-current': n.current ? 'page' : undefined }, n.icon && h(Icon, { name: n.icon }), n.label, n.count != null && h('span', { className: 'ss-count' }, n.count))
        }))),
      h('main', { className: 'ss-main' }, p.children)))
  }

  function DataTable(p) {
    var s = R.useState(p.defaultSort || null), sort = s[0], setSort = s[1]
    var a = R.useState(false), all = a[0], setAll = a[1]
    var size = p.pageSize || 50, rows = p.rows
    if (sort) {
      var by = function (r) { return r[sort.key] }
      rows = rows.slice().sort(function (x, y) { var u = by(x), v = by(y); return (u == null) - (v == null) || (typeof u === 'number' && typeof v === 'number' ? u - v : String(u).localeCompare(String(v))) * (sort.desc ? -1 : 1) })
    }
    if (!rows.length) return h(EmptyState, null, p.empty || 'Nothing here yet.')
    var shown = all ? rows : rows.slice(0, size), keys = rowKeys(shown)
    return h(R.Fragment, null, h('div', { className: 'ss-table-wrap' }, h('table', { className: 'ss-table' },
      p.caption && h('caption', { className: 'ss-sr' }, p.caption),
      h('thead', null, h('tr', null, p.columns.map(function (c) {
        var on = sort && sort.key === c.key
        return h('th', { key: c.key, scope: 'col', className: c.number ? 'num' : undefined, 'aria-sort': on ? (sort.desc ? 'descending' : 'ascending') : undefined },
          c.sort === false ? c.label : h('button', { type: 'button', className: 'ss-sort', 'data-on': on ? '' : undefined, onClick: function () { setSort({ key: c.key, desc: on ? !sort.desc : false }) } }, c.label, on && h('span', { 'aria-hidden': true }, sort.desc ? '↓' : '↑')))
      }))),
      h('tbody', null, shown.map(function (r, i) {
        return h('tr', { key: keys[i] }, p.columns.map(function (c) { return h('td', { key: c.key, className: c.number ? 'num' : undefined }, c.render ? c.render(r) : r[c.key] == null ? '' : r[c.key]) }))
      })))),
      rows.length > size && h('div', { className: 'ss-more' }, all ? 'Showing all ' + rows.length + '.' : 'Showing ' + size + ' of ' + rows.length + '.', h(Button, { size: 'sm', onClick: function () { setAll(!all) } }, all ? 'Show fewer' : 'Show all')))
  }

  function RowList(p) {
    var keys = rowKeys(p.rows)
    return h('ul', { className: 'ss-rows' }, p.rows.map(function (r, i) {
      return h('li', { key: keys[i] }, h('span', { className: 'grow' }, r.label, r.sub && h('span', { className: 'sub' }, r.sub)), r.tag, r.value != null && h('span', { className: 'fig' }, r.value))
    }))
  }

  function KeyValue(p) {
    var rows = p.rows.filter(function (r) { return r[1] != null && r[1] !== '' })
    return h('dl', { className: 'ss-kv' }, rows.map(function (r, i) { return h(R.Fragment, { key: i }, h('dt', null, r[0]), h('dd', null, r[1])) }))
  }

  function Stat(p) {
    return h('div', { className: cx('ss-stat', p.hero && 'ss-stat-hero') }, h('div', { className: 'ss-label' }, p.label), h('div', { className: 'ss-stat-value' }, p.value), p.children && h('div', { className: 'ss-hint' }, p.children))
  }

  function Meter(p) {
    var v = Math.max(0, p.value || 0), top = Math.max(p.max, v, 1e-9), fill = Math.min(v, p.max) / top * 100, over = v > p.max ? (v - p.max) / top * 100 : 0
    return h('div', { className: 'ss-meter', role: 'meter', 'aria-label': p.label, 'aria-valuemin': 0, 'aria-valuemax': p.max, 'aria-valuenow': Math.min(v, p.max), 'aria-valuetext': p.text },
      h('div', { className: 'ss-meter-track' }, fill > 0 && h('div', { className: 'ss-meter-fill', style: { width: fill + '%' } }), over > 0 && h('div', { className: 'ss-meter-over', style: { width: 'calc(' + over + '% - 2px)' } })),
      p.mark != null && h('div', { className: 'ss-meter-mark', style: { left: Math.min(100, p.mark / top * 100) + '%' } }))
  }

  function Choice(p) {
    var a = Object.assign({ type: 'button' }, rest(p, ['state', 'hotkey', 'className', 'children']))
    a.className = cx('ss-btn ss-choice', p.state && 'ss-' + p.state, p.className)
    return h('button', a, p.hotkey && h(Key, null, p.hotkey), h('span', null, p.children),
      p.state && p.state !== 'picked' && h('span', { className: 'ss-sr' }, p.state === 'right' ? ', right' : ', wrong'))
  }

  function Key(p) { return h('kbd', { className: 'ss-key', 'aria-hidden': true }, p.children) }

  function ActionBar(p) { return h('div', { className: cx('ss-actionbar', p.className) }, p.children) }

  var SPLIT = ['blue', 'orange', 'teal', 'violet', 'neutral'].map(function (c) { return 'var(--data-' + c + ')' })
  function SplitBar(p) {
    var parts = p.parts.filter(function (x) { return x.value > 0 }), format = p.format || String
    var color = function (x) { return x.color || SPLIT[p.parts.indexOf(x) % SPLIT.length] }
    return h('div', { className: 'ss-split' },
      h('div', { className: 'ss-split-bar', role: 'img', 'aria-label': (p.label ? p.label + ': ' : '') + parts.map(function (x) { return x.label + ' ' + format(x.value) }).join(', ') },
        parts.map(function (x, i) { return h('span', { key: i, style: { flexGrow: x.value, background: color(x) } }) })),
      h('div', { className: 'ss-legend', 'aria-hidden': true }, parts.map(function (x, i) { return h('span', { key: i }, h('i', { className: 'ss-swatch', style: { background: color(x) } }), x.label, h('b', null, format(x.value))) }), p.total && h('span', null, p.total)))
  }

  function Ring(p) {
    var v = Math.max(0, Math.min(100, (p.value || 0) / (p.max || 100) * 100))
    return h('div', { className: 'ss-ring', role: 'img', 'aria-label': p.label + ': ' + p.text, style: { '--value': v } }, h('div', { 'aria-hidden': true }, h('strong', null, p.text), p.children))
  }

  function Tag(p) {
    return h('span', { className: cx('ss-tag', p.tone && 'ss-' + p.tone) }, p.tone && h(Icon, { name: p.icon || TONE_ICON[p.tone], size: 13 }), p.children)
  }

  function Banner(p) {
    var t = p.tone || 'info'
    return h('div', { className: 'ss-banner ss-' + t, role: t === 'bad' ? 'alert' : 'status' }, h(Icon, { name: TONE_ICON[t] }), h('div', { className: 'ss-said' }, p.children), p.action)
  }

  function Note(p) {
    return h('div', { className: 'ss-note', role: p.tone === 'bad' ? 'alert' : 'status' }, p.tone && h(Icon, { name: TONE_ICON[p.tone] }), h('span', null, p.children), p.onUndo && h('button', { type: 'button', onClick: p.onUndo }, 'Undo'))
  }

  /* A dialog taken off the page while open: closed first, so focus goes back where it came from. */
  function useCloseOnLeave(ref, still) {
    R.useLayoutEffect(function () {
      var d = ref.current
      return function () { if (!still && d && d.open) d.close() }
    }, [])
  }
  function Dialog(p) {
    var ref = R.useRef(null), id = R.useId()
    R.useEffect(function () {
      var d = ref.current
      if (p.still || !d) return
      if (p.open && !d.open) d.showModal()
      if (!p.open && d.open) d.close()
    }, [p.open, p.still])
    useCloseOnLeave(ref, p.still)
    return h('dialog', { ref: ref, onMouseDown: p.closeOutside && function (e) { if (pressedOutside(e, ref.current)) { e.preventDefault(); ref.current.close() } }, className: cx('ss-dialog', p.still && 'ss-dialog-still'), open: p.still ? true : undefined, 'aria-labelledby': id, onClose: p.onClose },
      h('h2', { id: id }, p.title), p.children, h('div', { className: 'ss-dialog-actions' }, p.actions))
  }

  /* Controlled by `open`: Close and Escape only ask, through onClose. The sheet closes when open turns false, so a parent
     that says no keeps it open and nothing gets stuck. */
  function Sheet(p) {
    var ref = R.useRef(null), id = R.useId(), again = R.useState(0)
    var modal = !!p.modal
    R.useEffect(function () {
      var d = ref.current
      if (p.still || !d) return
      if (d.open && (!p.open || d.ssModal !== modal)) d.close()
      if (p.open && !d.open) { d.ssModal = modal; if (modal) d.showModal(); else d.show() }
    })
    useCloseOnLeave(ref, p.still)
    var ask = function () { if (p.onClose) p.onClose() }
    var mine = function (e) { return e.target === ref.current }
    return h('dialog', { ref: ref, className: cx('ss-sheet', p.still && 'ss-sheet-still'), open: p.still ? true : undefined, 'aria-labelledby': id,
      /* Escape on a modal sheet */
      onCancel: function (e) { if (mine(e) && e.cancelable) { e.preventDefault(); ask() } },
      /* closed by the browser and not by us (a second Escape, a form with method="dialog"): tell the parent, then follow it */
      onClose: function (e) { if (mine(e) && p.open && !ref.current.open) { ask(); again[1](function (n) { return n + 1 }) } },
      /* Escape on a sheet that is not modal, while focus is in it */
      onKeyDown: function (e) { if (!modal && !p.still && e.key === 'Escape' && !e.defaultPrevented && e.target.closest('dialog') === ref.current) { e.preventDefault(); ask() } } },
      h('div', { className: 'ss-sheet-head' }, h('h2', { id: id }, p.title), h(IconButton, { icon: 'close', label: 'Close', variant: 'ghost', onClick: ask })), p.children)
  }

  function Well(p) { return h('div', { className: cx('ss-well', p.className) }, p.children) }

  function Dot(p) {
    return h('span', { className: cx('ss-dot', p.tone && 'ss-' + p.tone), role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true })
  }

  function Progress(p) {
    var max = p.max || 100, now = Math.max(0, Math.min(max, p.value || 0))
    var fill = function (v, c) { return h('div', { className: c, style: { width: Math.max(0, Math.min(100, v / max * 100)) + '%' } }) }
    return h('div', { className: 'ss-progress', role: 'progressbar', 'aria-label': p.label, 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': now, 'aria-valuetext': p.text },
      p.behind != null && fill(p.behind, 'ss-progress-behind'), fill(now))
  }

  function EmptyState(p) {
    return h('div', { className: 'ss-empty' }, p.icon && h(Icon, { name: p.icon, size: 28 }), h('div', { className: 'ss-said' }, p.children), p.action)
  }

  /* Charts */
  function useWidth() {
    var ref = R.useRef(null), s = R.useState(560)
    R.useLayoutEffect(function () {
      var set = function () { if (ref.current) s[1](ref.current.clientWidth || 560) }
      set()
      var o = new ResizeObserver(set); o.observe(ref.current)
      return function () { o.disconnect() }
    }, [])
    return [ref, s[0]]
  }
  // Where everything in a chart goes, in pixels. No framework, no DOM: sheet.js and the Svelte charts both draw from it.
var plain = function (n) { return n.toLocaleString('en-US') }
function ticksFor(lo, hi) {
  var raw = (hi - lo) / 3 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p, step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p, out = []
  for (var v = Math.floor(lo / step) * step; v < hi + step * .999; v += step) out.push(+v.toFixed(10))
  return out
}
/* what is above zero, or below it */
function sum(vs, sign) { return vs.reduce(function (a, v) { return v * sign > 0 ? a + v : a }, 0) }
var COLORS = ['blue', 'orange', 'violet', 'teal', 'green', 'slate', 'pink', 'neutral']
function chartShape(p, W, bars) {
  var H = p.height || 180, f = p.format || plain, n = p.labels.length
  var series = p.series.map(function (s, i) { return Object.assign({ color: COLORS[i % 8] }, s) })
  var tops = [], lows = []
  p.labels.forEach(function (_, i) {
    var vs = series.map(function (s) { return s.values[i] }).filter(function (v) { return v != null })
    if (bars) { tops.push(sum(vs, 1)); lows.push(sum(vs, -1)) } else { tops = tops.concat(vs); lows = lows.concat(vs) }
  })
  if (p.limit != null) { tops.push(p.limit); lows.push(p.limit) }
  if (!tops.length) tops.push(0)
  var lo = !lows.length ? 0 : p.fit && !bars ? Math.min.apply(null, lows) : Math.min(0, Math.min.apply(null, lows))
  var t = ticksFor(lo, Math.max.apply(null, tops)), lo2 = t[0], hi = t[t.length - 1]
  if (hi === lo2) hi = lo2 + 1
  var left = 10 + 7 * Math.max.apply(null, t.map(function (v) { return f(v).length })), right = 8, top = 18, bottom = 22
  var pw = Math.max(10, W - left - right), band = pw / (bars ? Math.max(1, n) : Math.max(1, n - 1))
  var X = function (i) { return left + (bars ? (i + .5) * band : n === 1 ? pw / 2 : i * band) }
  var Y = function (v) { return top + (H - top - bottom) * (1 - (v - lo2) / (hi - lo2)) }
  var longest = Math.max.apply(null, [1].concat(p.labels.map(function (l) { return l.length })))
  var every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / (12 + (bars ? 7 : 11) * longest)))))
  var marks = []
  if (bars) p.labels.forEach(function (_, i) {
    var up = 0, down = 0, bw = Math.max(3, Math.min(44, band * .66))
    series.forEach(function (s, k) {
      var v = s.values[i]; if (!v) return
      /* above zero stacks up, below zero stacks down; dir is which way this one grows on the screen */
      var at = v > 0 ? up : down, dir = v > 0 ? -1 : 1, y0 = Y(at), y1 = Y(at + v), last = !series.slice(k + 1).some(function (z) { return z.values[i] * v > 0 })
      var r = last ? Math.max(0, Math.min(2, Math.abs(y0 - y1))) : 0, x = X(i) - bw / 2, foot = y0 + (at ? dir : 0)
      marks.push({ key: i + '-' + k, color: s.color, d: 'M' + x + ',' + foot + 'V' + (y1 - dir * r) + 'q0,' + dir * r + ' ' + r + ',' + dir * r + 'h' + (bw - 2 * r) + 'q' + r + ',0 ' + r + ',' + -dir * r + 'V' + foot + 'Z' })
      if (v > 0) up += v; else down += v
    })
  })
  else series.forEach(function (s, k) {
    var base = Y(Math.max(lo2, Math.min(hi, 0))), d = '', pen = false, first = null, end = null
    s.values.forEach(function (v, i) { if (v == null) { pen = false; return } d += (pen ? 'L' : 'M') + X(i) + ',' + Y(v); pen = true; if (first == null) first = i; end = i })
    var whole = first != null && s.values.slice(first, end + 1).every(function (v) { return v != null })
    /* a value with nothing beside it has no line, so it gets a dot */
    var dots = s.values.map(function (v, i) { return { x: X(i), y: v == null ? 0 : Y(v), i: i } }).filter(function (o) { return s.values[o.i] != null && s.values[o.i - 1] == null && s.values[o.i + 1] == null })
    marks.push({ key: k, color: s.color, d: d, dots: dots, area: series.length === 1 && whole && end > first ? d + 'L' + X(end) + ',' + base + 'L' + X(first) + ',' + base + 'Z' : null })
  })
  var li = n - 1, ends = series.map(function (s) { return s.values[li] }).filter(function (v) { return v != null })
  var last = !n || !ends.length ? null : bars ? sum(ends, 1) + sum(ends, -1) : series[0].values[li]
  /* keeps a centered word inside the chart */
  var inside = function (x, text, wide) { return Math.max(0, Math.min(x, W - 2 - text.length * wide / 2)) }
  return { W: W, H: H, f: f, series: series, n: n, ticks: t.map(function (v) { return { v: v, y: Y(v), text: f(v) } }), left: left, right: right, top: top, bottom: bottom, band: band, X: X, Y: Y, marks: marks,
    names: p.labels.map(function (l, i) { return { text: l, x: bars || n === 1 ? inside(X(i), l, 6.4) : X(i), i: i, show: (li - i) % every === 0, anchor: bars || n === 1 ? 'middle' : i === 0 ? 'start' : i === li ? 'end' : 'middle' } }),
    value: last == null ? null : { text: f(last), x: bars || n === 1 ? inside(X(li), f(last), 7) : W - right, y: Y(bars ? sum(ends, 1) : last) + (!bars && series[0].values[li - 1] > last && Y(last) + 20 < H - bottom ? 18 : -7), anchor: bars || n === 1 ? 'middle' : 'end' },
    limit: p.limit == null ? null : { y: Y(p.limit), text: p.limitLabel },
    at: function (x) { var i = n === 1 ? 0 : bars ? Math.floor((x - left) / band) : Math.round((x - left) / band); return i >= 0 && i < n ? i : null } }
}

  function legend(items) { return h('div', { className: 'ss-legend' }, items.map(function (s, i) { return h('span', { key: i }, h('i', { className: 'ss-swatch', style: { background: 'var(--data-' + s.color + ')' } }), s.label) })) }
  function hidden(caption, labels, series, f) {
    return h('div', { className: 'ss-sr' }, h('table', null, h('caption', null, caption), h('thead', null, h('tr', null, h('td', null), series.map(function (s, k) { return h('th', { key: k, scope: 'col' }, s.label) }))),
      h('tbody', null, labels.map(function (l, i) { return h('tr', { key: i }, h('th', { scope: 'row' }, l), series.map(function (s, k) { return h('td', { key: k }, s.values[i] == null ? '' : f(s.values[i])) })) }))))
  }
  function chart(p, bars) {
    var w = useWidth(), c = chartShape(p, w[1], bars), W = c.W, H = c.H, n = c.n, f = c.f
    var hv = R.useState(null), hover = hv[0] != null && hv[0] < n ? hv[0] : null, setHover = hv[1]
    var move = function (e) { setHover(c.at(e.clientX - e.currentTarget.getBoundingClientRect().left)) }
    var key = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && n) { e.preventDefault(); setHover(function (o) { return Math.max(0, Math.min(n - 1, (o == null ? (d > 0 ? -1 : n) : o) + d)) }) } }
    return h('div', { className: 'ss-chart', ref: w[0] },
      h('svg', { height: H, role: 'img', 'aria-label': p.label, tabIndex: 0, onMouseMove: move, onMouseLeave: function () { setHover(null) }, onKeyDown: key, onBlur: function () { setHover(null) } },
        c.ticks.map(function (t) { return h('g', { key: t.v }, h('line', { x1: c.left, x2: W - c.right, y1: t.y, y2: t.y, className: t.v === 0 ? 'axis' : 'gridline' }), h('text', { x: c.left - 8, y: t.y + 4, textAnchor: 'end' }, t.text)) }),
        bars && hover != null && h('rect', { x: c.left + hover * c.band, y: c.top, width: c.band, height: H - c.top - c.bottom, fill: 'var(--sunken)' }),
        c.marks.map(function (m) { return bars ? h('path', { key: m.key, fill: 'var(--data-' + m.color + ')', d: m.d }) : h('g', { key: m.key }, m.area && h('path', { className: 'area', d: m.area, fill: 'var(--data-' + m.color + ')' }), h('path', { className: 'line', d: m.d, fill: 'none', stroke: 'var(--data-' + m.color + ')', strokeWidth: 2.5, strokeLinejoin: 'round' }), m.dots.map(function (o) { return h('circle', { key: o.i, cx: o.x, cy: o.y, r: 3.5, fill: 'var(--data-' + m.color + ')' }) })) }),
        !bars && hover != null && c.series.map(function (s, k) { return s.values[hover] != null && h('circle', { key: k, cx: c.X(hover), cy: c.Y(s.values[hover]), r: 4, fill: 'var(--data-' + s.color + ')', stroke: 'var(--surface)', strokeWidth: 2 }) }),
        c.limit && h('g', null, h('path', { className: 'limit', d: 'M' + c.left + ',' + c.limit.y + 'H' + (W - c.right) }), h('text', { x: c.left + 4, y: c.limit.y - 6 }, c.limit.text)),
        c.value && h('text', { className: 'val', x: c.value.x, y: c.value.y, textAnchor: c.value.anchor }, c.value.text),
        c.names.map(function (l) { return l.show && h('text', { key: l.i, x: l.x, y: H - 5, textAnchor: l.anchor }, l.text) })),
      hover != null && h('div', { className: 'ss-tip', style: { left: Math.max(0, Math.min(W - 150, c.X(hover) + 10)) } }, h('strong', null, p.labels[hover]), c.series.map(function (s, k) { return s.values[hover] != null && h('div', { key: k }, h('i', { className: 'ss-swatch', style: { background: 'var(--data-' + s.color + ')' } }), s.label + ' ' + f(s.values[hover])) })),
      c.series.length > 1 && legend(c.series), hidden(p.label, p.labels, c.series, f))
  }
  function BarChart(p) { return chart(p, true) }
  function LineChart(p) { return chart(p, false) }

  /* Parts added in 2.0.0 */
  function Hero(p) {
    return h('div', { className: 'ss-hero-wrap' }, h('section', { className: 'ss-hero' }, h('div', { className: 'ss-hero-head' }, h('span', null, p.label), p.tag),
      h('div', { className: 'ss-hero-value' }, p.value), p.note && h('p', { className: 'ss-hero-note' }, p.note), p.children && h('div', { className: 'ss-hero-body' }, p.children)))
  }

  function links(p, icons) {
    return p.nav.map(function (n, i) { return h('a', { key: i, href: n.href, onClick: p.onSelect && function (e) { if (plainPress(e)) { e.preventDefault(); p.onSelect(n) } }, 'aria-current': n.current ? 'page' : undefined }, icons && n.icon && h(Icon, { name: n.icon }), icons ? h('span', null, n.label) : n.label, n.count != null && h('span', { className: 'ss-count' }, n.count)) })
  }
  function NavBar(p) {
    var s = R.useState(false), open = s[0], set = s[1], btn = R.useRef(null)
    return h('header', { className: 'ss-bar', 'data-open': open ? '' : undefined, onKeyDown: function (e) { if (e.key === 'Escape' && open && !e.defaultPrevented) { set(false); btn.current.focus() } } },
      h('a', { className: 'ss-brand', href: p.home || '/', onClick: p.onSelect && function (e) { if (plainPress(e)) { e.preventDefault(); set(false); p.onSelect({ label: p.name, href: p.home || '/' }) } } }, p.logo, p.name),
      h('nav', { className: 'ss-bar-links', 'aria-label': 'Main', onClick: function (e) { if (e.target.closest('a')) set(false) } }, links(p)),
      p.children && h('div', { className: 'ss-bar-end' }, p.children),
      h('button', { ref: btn, type: 'button', className: 'ss-btn ss-menu-btn', 'aria-expanded': open, onClick: function () { set(!open) } }, 'Menu'))
  }
  function BottomBar(p) { return h('nav', { className: 'ss-bottombar', 'aria-label': 'Main' }, links(p, true)) }

  /* Open, place and close for anything that hangs under a button. */
  function useOpen(end) {
    var s = R.useState(false), open = s[0], set = s[1], box = R.useRef(null), btn = R.useRef(null)
    R.useEffect(function () {
      if (!open) return
      var drop = floatBox(box.current.lastElementChild, btn.current, end), quiet = closeBox(box.current, btn.current, function () { set(false) })
      return function () { drop(); quiet() }
    }, [open, end])
    return { open: open, set: set, box: box, btn: btn }
  }
  function Popover(p) {
    var o = useOpen(p.end), id = R.useId()
    return h('span', { className: cx('ss-pop', p.end && 'ss-pop-end'), ref: o.box },
      h('button', { ref: o.btn, type: 'button', className: cx('ss-btn', p.variant && 'ss-btn-' + p.variant, p.size && 'ss-btn-' + p.size), 'aria-expanded': o.open, 'aria-controls': id, onClick: function () { o.set(!o.open) } }, p.icon && h(Icon, { name: p.icon }), p.label),
      h('div', { className: 'ss-pop-box', id: id, hidden: !o.open }, o.open && p.children))
  }
  /* Moves focus between the enabled buttons of a menu. */
  function roam(e, root) {
    var step = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key]
    if (!step) return
    var all = Array.prototype.slice.call(root.querySelectorAll('[role="menuitem"]:not(:disabled)')), at = all.indexOf(document.activeElement)
    e.preventDefault()
    if (all.length) all[step === 'first' ? 0 : step === 'last' ? all.length - 1 : (at + step + all.length) % all.length].focus()
  }
  function Menu(p) {
    var o = useOpen(p.end), id = R.useId(), list = R.useRef(null)
    R.useEffect(function () { if (o.open && list.current) { var f = list.current.querySelector('[role="menuitem"]:not(:disabled)'); if (f) f.focus() } }, [o.open])
    return h('span', { className: cx('ss-pop', p.end && 'ss-pop-end'), ref: o.box },
      h('button', { ref: o.btn, type: 'button', className: cx('ss-btn', p.iconOnly && 'ss-btn-icon', p.variant && 'ss-btn-' + p.variant, p.size && 'ss-btn-' + p.size), 'aria-haspopup': 'menu', 'aria-expanded': o.open, 'aria-controls': id, 'aria-label': p.iconOnly ? p.label : undefined, onClick: function () { o.set(!o.open) } }, p.icon && h(Icon, { name: p.icon }), !p.iconOnly && p.label),
      h('div', { className: 'ss-pop-box ss-menu', id: id, role: 'menu', 'aria-label': p.label, hidden: !o.open, ref: list, onKeyDown: function (e) { if (e.key === 'Tab') o.set(false); else roam(e, list.current) } },
        p.items.map(function (m, i) {
          return h('button', { key: i, type: 'button', role: 'menuitem', tabIndex: -1, className: 'ss-menu-item', 'data-tone': m.tone, disabled: m.disabled, onClick: function () { o.set(false); if (o.btn.current) o.btn.current.focus(); if (m.onSelect) m.onSelect() } }, m.icon && h(Icon, { name: m.icon }), m.label, m.sub && h('span', { className: 'sub' }, m.sub))
        })))
  }

  var plainText = function (t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() }
  function matching(items, text) { var q = plainText(text).split(/\s+/).filter(Boolean); return items.filter(function (i) { var t = plainText(i.label + ' ' + (i.sub || '') + ' ' + (i.group || '')); return q.every(function (w) { return t.indexOf(w) >= 0 }) }) }
  var wrap = function (at, d, n) { return n ? (at + d + n) % n : 0 }

  function Combobox(p) {
    var id = R.useId(), items = p.options.map(opt), chosen = items.filter(function (i) { return i.value === p.value })[0]
    var t = R.useState(null), text = t[0], setText = t[1], a = R.useState(0), at = a[0], setAt = a[1]
    var open = text != null, all = open ? matching(items, text) : [], found = all.slice(0, p.max || 50), now = Math.min(at, Math.max(0, found.length - 1))
    var input = R.useRef(null), list = R.useRef(null)
    /* what was picked is selected, so typing again starts over */
    var pick = function (i) { setText(null); if (p.onChange) p.onChange(i.value); setTimeout(function () { if (input.current && document.activeElement === input.current) input.current.select() }) }
    R.useEffect(function () { if (open) return floatBox(list.current, input.current, false, true) }, [open])
    R.useEffect(function () { var n = open && list.current.querySelector('[aria-selected="true"]'); if (n) n.scrollIntoView({ block: 'nearest' }) }, [open, now, text])
    return h('div', { className: 'ss-field' }, h('label', { className: 'ss-label', htmlFor: id }, p.label),
      h('div', { className: 'ss-combo' },
        h('input', { ref: input, id: id, className: 'ss-input', role: 'combobox', autoComplete: 'off', 'aria-expanded': open, 'aria-controls': id + 'l', 'aria-autocomplete': 'list', 'aria-activedescendant': open && found.length ? id + now : undefined, placeholder: p.placeholder, disabled: p.disabled,
          value: open ? text : chosen ? chosen.label : '', onFocus: function (e) { e.target.select() }, onClick: function () { if (!open) { setText(''); setAt(0) } }, onBlur: function () { setText(null) },
          onChange: function (e) { setText(e.target.value); setAt(0) },
          onKeyDown: function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!open) { setText(''); setAt(0) } else setAt(wrap(now, e.key === 'ArrowDown' ? 1 : -1, found.length)) }
            else if (e.key === 'Enter' && open) { e.preventDefault(); if (found[now]) pick(found[now]) }
            else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setText(null) }
          } }),
        h('div', { ref: list, className: 'ss-pop-box ss-menu', id: id + 'l', role: 'listbox', 'aria-label': p.label, hidden: !open },
          found.map(function (i, k) { return h('div', { key: k, id: id + k, role: 'option', className: 'ss-menu-item', 'aria-selected': k === now, onPointerDown: function (e) { e.preventDefault() }, onClick: function () { pick(i) } }, i.label, i.sub && h('span', { className: 'sub' }, i.sub)) }),
          open && !found.length && h('div', { className: 'ss-palette-group' }, 'Nothing matched.'), all.length > found.length && h('div', { className: 'ss-palette-group' }, 'The first ' + found.length + ' of ' + all.length + '. Keep typing to narrow it.'))),
      p.hint && h('p', { className: 'ss-hint' }, p.hint))
  }

  function CommandPalette(p) {
    var ref = R.useRef(null), id = R.useId(), t = R.useState(''), text = t[0], a = R.useState(0), at = a[0], setAt = a[1]
    var found = matching(p.items, text).slice(0, p.max || 50), now = Math.min(at, Math.max(0, found.length - 1))
    var close = function () { if (p.onClose) p.onClose() }
    R.useEffect(function () { var d = ref.current; if (p.still || !d) return; if (p.open && !d.open) { t[1](''); setAt(0); d.showModal() } if (!p.open && d.open) d.close() }, [p.open, p.still])
    R.useEffect(function () { var n = ref.current && ref.current.querySelector('[aria-selected="true"]'); if (n && !p.still) n.scrollIntoView({ block: 'nearest' }) }, [now, text])
    useCloseOnLeave(ref, p.still)
    /* closed first: closing gives focus back, and what is run may want to move it */
    var run = function (i) { if (!p.still) ref.current.close(); close(); if (i.onSelect) i.onSelect() }
    return h('dialog', { ref: ref, className: cx('ss-palette', p.still && 'ss-dialog-still'), open: p.still ? true : undefined, 'aria-label': p.label || 'Find anything', onClose: function () { if (p.open) close() }, onClick: function (e) { if (e.target === ref.current) close() } },
      h('input', { className: 'ss-palette-input', role: 'combobox', 'aria-expanded': true, 'aria-controls': id, 'aria-label': p.label || 'Find anything', 'aria-activedescendant': found.length ? id + now : undefined, placeholder: p.placeholder || 'Type to search', autoComplete: 'off', value: text,
        onChange: function (e) { t[1](e.target.value); setAt(0) },
        onKeyDown: function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt(wrap(now, e.key === 'ArrowDown' ? 1 : -1, found.length)) } else if (e.key === 'Enter' && found[now]) { e.preventDefault(); run(found[now]) } } }),
      h('div', { className: 'ss-palette-list', id: id, role: 'listbox', 'aria-label': 'Results' },
        found.map(function (i, k) { return h(R.Fragment, { key: k }, i.group && (!k || found[k - 1].group !== i.group) && h('div', { className: 'ss-palette-group', role: 'presentation' }, i.group), h('div', { id: id + k, role: 'option', className: 'ss-menu-item', 'aria-selected': k === now, onClick: function () { run(i) } }, i.icon && h(Icon, { name: i.icon }), i.label, i.sub && h('span', { className: 'sub' }, i.sub))) }),
        !found.length && h('div', { className: 'ss-empty' }, h('p', null, 'Nothing matched.'))))
  }

  function FileDrop(p) {
    var s = R.useState(false), over = s[0], set = s[1], take = function (list) { var f = Array.prototype.filter.call(list || [], function (x) { return accepts(x, p.accept) }); if (f.length && p.onFiles) p.onFiles(p.multiple ? f : f.slice(0, 1)) }
    return h('label', { className: 'ss-drop', 'data-over': over ? '' : undefined, onDragOver: function (e) { e.preventDefault(); if (!p.disabled) set(true) }, onDragLeave: function () { set(false) }, onDrop: function (e) { e.preventDefault(); set(false); if (!p.disabled) take(e.dataTransfer.files) } },
      h(Icon, { name: 'upload', size: 24 }), h('span', null, p.children || 'Drop a file here, or choose one'), p.hint && h('span', { className: 'ss-hint' }, p.hint),
      h('input', { type: 'file', className: 'ss-sr', accept: p.accept, multiple: p.multiple, disabled: p.disabled, onChange: function (e) { take(e.target.files); e.target.value = '' } }))
  }

  function Steps(p) { return h('ol', { className: 'ss-steps', 'aria-label': p.label }, p.steps.map(function (s, i) { return h('li', { key: i, 'data-done': i < p.current ? '' : undefined, 'aria-current': i === p.current ? 'step' : undefined }, s, i < p.current && h('span', { className: 'ss-sr' }, ', done')) })) }
  function Toolbar(p) { return h('div', { className: 'ss-toolbar', role: 'group', 'aria-label': p.label }, p.children, p.end && h('div', { className: 'end' }, p.end)) }
  function Breadcrumbs(p) { return h('nav', { 'aria-label': 'Breadcrumbs' }, h('ol', { className: 'ss-crumbs' }, p.items.map(function (i, k) { return h('li', { key: k }, i.href ? h('a', { href: i.href }, i.label) : h('span', { 'aria-current': 'page' }, i.label)) }))) }
  function Skeleton(p) { return h('span', { className: 'ss-skeleton', 'aria-hidden': true, style: { width: p.width, height: p.height } }) }
  function Tooltip(p) {
    var id = R.useId(), ref = R.useRef(null), on = function () { tipOn(ref.current) }, off = function () { tipOff(ref.current) }
    R.useEffect(function () { describe(ref.current, id) })
    return h('span', { className: 'ss-tooltip', ref: ref, onMouseEnter: on, onMouseLeave: off, onFocus: on, onBlur: off }, p.children, h('span', { role: 'tooltip', id: id }, p.text))
  }

  /* Notes that queue at the bottom and leave by themselves. An error stays until it is closed. */
  var queue = [], heard = [], count = 0
  var tell = function () { queue = queue.slice(); heard.forEach(function (f) { f(queue) }) }
  function dismiss(id) { queue = queue.filter(function (n) { return n.id !== id }); tell() }
  function notify(text, o) {
    o = o || {}
    var n = { id: ++count, text: text, tone: o.tone, onUndo: o.onUndo }
    queue = addNote(queue, n); tell()
    if (o.tone !== 'bad') setTimeout(function () { dismiss(n.id) }, o.ms || (o.onUndo ? 8000 : 4000))
    return n.id
  }
  function Notes() {
    var s = R.useState(queue), home = R.useRef(null), ref = R.useRef(null)
    R.useEffect(function () { heard.push(s[1]); s[1](queue); return function () { heard = heard.filter(function (f) { return f !== s[1] }) } }, [])
    R.useEffect(function () { liftNotes(ref.current, home.current, s[0].length ? s[0][s[0].length - 1].id : 0) }, [s[0]])
    /* back where React put it before React takes it away */
    R.useLayoutEffect(function () { var el = ref.current, back = home.current; return function () { back.appendChild(el) } }, [])
    return h('div', { ref: home }, h('div', { className: 'ss-notes', ref: ref }, s[0].map(function (n) {
      return h('div', { key: n.id, className: 'ss-note', role: n.tone === 'bad' ? 'alert' : 'status' }, n.tone && h(Icon, { name: TONE_ICON[n.tone] }), h('span', null, n.text),
        n.onUndo && h('button', { type: 'button', onClick: function () { dismiss(n.id); n.onUndo() } }, 'Undo'), n.tone === 'bad' && h('button', { type: 'button', onClick: function () { dismiss(n.id) } }, 'Close'))
    })))
  }

  /* Shows one example in light and dark, each in its own accent. Used by the previews. */
  function BothModes(p) {
    return h('div', { style: { display: 'grid', gridTemplateColumns: p.stacked ? 'minmax(0,1fr)' : 'repeat(auto-fit,minmax(min(340px,100%),1fr))' } }, [['light', 'blue'], ['dark', 'coral']].map(function (x) {
      return h('div', { key: x[0], 'data-theme': x[0], 'data-accent': p.accent || x[1], 'data-density': p.density, style: { padding: 24, minWidth: 0 } }, h(p.example))
    }))
  }

  window.Stylesheet = { Icon: Icon, Button: Button, IconButton: IconButton, Confirm: Confirm, Segmented: Segmented, Chip: Chip, Field: Field, Checkbox: Checkbox, AppShell: AppShell, PageHeader: PageHeader, Panel: Panel, Tabs: Tabs, DataTable: DataTable, RowList: RowList, KeyValue: KeyValue, Stat: Stat, Meter: Meter, Choice: Choice, Key: Key, ActionBar: ActionBar, SplitBar: SplitBar, Ring: Ring, BarChart: BarChart, LineChart: LineChart, Tag: Tag, Banner: Banner, Note: Note, Dialog: Dialog, EmptyState: EmptyState, Switch: Switch, Sheet: Sheet, Well: Well, Dot: Dot, Progress: Progress, Hero: Hero, NavBar: NavBar, BottomBar: BottomBar, Popover: Popover, Menu: Menu, Combobox: Combobox, CommandPalette: CommandPalette, FileDrop: FileDrop, Steps: Steps, Toolbar: Toolbar, Breadcrumbs: Breadcrumbs, Skeleton: Skeleton, Tooltip: Tooltip, Notes: Notes, notify: notify, dismiss: dismiss, BothModes: BothModes, iconNames: Object.keys(ICONS) }
})()

export const { Icon, Button, IconButton, Confirm, Segmented, Choice, Key, Chip, Field, Checkbox, AppShell, PageHeader, ActionBar, Panel, Tabs, DataTable, RowList, KeyValue, Stat, Meter, SplitBar, Ring, BarChart, LineChart, Tag, Banner, Note, Dialog, EmptyState, Switch, Progress, Dot, Well, Sheet, Hero, NavBar, BottomBar, Popover, Menu, Combobox, CommandPalette, FileDrop, Steps, Toolbar, Breadcrumbs, Skeleton, Tooltip, Notes, notify, dismiss, iconNames } = window.Stylesheet
