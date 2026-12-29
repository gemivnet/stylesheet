import * as React from 'react'
const window = { React };
/* Thin React wrappers over the classes in sheet.css. Classic script: reads window.React, sets window.Stylesheet.
   Apps that do not use React copy the markup these produce; each component's README shows it. */
(function () {
  'use strict'
  var R = window.React, h = R.createElement
  var ICONS = {"home":"M3 10.5 12 3l9 7.5M5.5 9v11h13V9","food":"M6 3v8a2 2 0 0 0 2 2v8M6 3v5M9 3v5M17.5 3c-1.5 0-2.5 2-2.5 5s1 4 2.5 4v9","weight":"M5 9h14l1.5 11H3.5L5 9Zm4-1a3 3 0 0 1 6 0","activity":"M3 12h4l2.5-7 5 14 2.5-7H21","more":"M5 12h.01M12 12h.01M19 12h.01","plus":"M12 5v14M5 12h14","check":"M5 12.5 10 17l9-10","chevL":"M14 6l-6 6 6 6","chevR":"M10 6l6 6-6 6","chevD":"M6 10l6 6 6-6","search":"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4","camera":"M4 8h3l1.5-2h7L17 8h3v11H4Zm8 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z","flame":"M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-.7-.2-1.3-.5-1.8C16 10 17 12 17 14.5a5 5 0 0 1-10 0C7 10 11 8 12 3Z","link":"M9 14a4 4 0 0 0 5.5.3l2.7-2.7a4 4 0 0 0-5.6-5.6L10 7.5M15 10a4 4 0 0 0-5.5-.3L6.8 12.4a4 4 0 0 0 5.6 5.6L14 16.5","star":"M12 4l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5L7.5 17.6l1-5L4.8 9.2l5-.6Z","bell":"M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0","edit":"M5 19h3l9-9-3-3-9 9v3ZM14 7l3 3","trend":"M3 17l5-5 4 3 7-8M21 4h-4M21 4v4","walk":"M13 4a1.6 1.6 0 1 0 0-.1ZM11 9l3 2 1 4M8 21l3-6-2-5-3 3M15 13l3 2","gear":"M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM12 3l1 2.5 2.6-.8.6 2.7 2.6 1-1 2.6 1 2.6-2.6 1-.6 2.7-2.6-.8L12 21l-1-2.5-2.6.8-.6-2.7-2.6-1 1-2.6-1-2.6 2.6-1 .6-2.7 2.6.8L12 3Z","info":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5M12 7.5h.01","drop":"M12 3c3.5 4.5 6 7.6 6 10.5a6 6 0 0 1-12 0C6 10.6 8.5 7.5 12 3Z","close":"M6 6l12 12M18 6 6 18","chevU":"M6 14l6-6 6 6","menu":"M4 6h16M4 12h16M4 18h16","external":"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6","warning":"M12 4l9 16H3ZM12 10v4M12 17h.01","copy":"M9 9h11v11H9ZM5 15H4V4h11v1","trash":"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5","mic":"M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6","download":"M12 4v11M7 10l5 5 5-5M5 20h14","upload":"M12 15V4M7 9l5-5 5 5M5 20h14","refresh":"M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"}
  var cx = function () { return Array.prototype.filter.call(arguments, Boolean).join(' ') }
  var rest = function (p, own) { var o = {}; for (var k in p) if (own.indexOf(k) < 0) o[k] = p[k]; return o }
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
    var s = R.useState(!!p.defaultAsking), asking = s[0], set = s[1]
    if (!asking) return h(Button, { variant: 'danger', size: p.size, onClick: function () { set(true) } }, p.children)
    return h('span', { className: 'ss-confirm', role: 'group' }, h('span', null, p.question),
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
    var a = rest(p, ['label', 'hint', 'error', 'prefix', 'suffix', 'options', 'multiline', 'compact'])
    a.id = id; a.className = cx('ss-input', p.compact && 'ss-input-sm')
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
    return h('header', { className: 'ss-pagehead' }, h('div', null, h('h1', null, p.title), p.children && h('p', null, p.children)), p.actions && h('div', { className: 'ss-row' }, p.actions))
  }

  function Tabs(p) {
    return h('nav', { className: 'ss-tabs', 'aria-label': p.label || 'Sections' }, p.tabs.map(function (t) {
      return h('a', { key: t.href, href: t.href, 'aria-current': t.current ? 'page' : undefined, onClick: p.onSelect && function (e) { e.preventDefault(); p.onSelect(t) } }, t.label, t.count != null && h('span', { className: 'ss-count' }, t.count))
    }))
  }

  function AppShell(p) {
    var s = R.useState(false), open = s[0], set = s[1]
    return h('div', { className: 'ss-shell' }, h('div', { className: 'ss-shell-in', style: p.minHeight ? { minHeight: p.minHeight } : undefined },
      h('aside', { className: 'ss-side', 'data-open': open ? '' : undefined },
        h('div', { className: 'ss-side-top' }, h('a', { className: 'ss-brand', href: p.home || '#' }, p.logo, p.name),
          h('button', { type: 'button', className: 'ss-btn ss-menu-btn', 'aria-expanded': open, onClick: function () { set(!open) } }, 'Menu')),
        h('nav', { className: 'ss-nav', 'aria-label': 'Main' }, p.nav.map(function (n) {
          return h('a', { key: n.label, href: n.href, 'aria-current': n.current ? 'page' : undefined }, n.icon && h(Icon, { name: n.icon }), n.label, n.count != null && h('span', { className: 'ss-count' }, n.count))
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
    var shown = all ? rows : rows.slice(0, size)
    return h(R.Fragment, null, h('div', { className: 'ss-table-wrap' }, h('table', { className: 'ss-table' },
      p.caption && h('caption', { className: 'ss-sr' }, p.caption),
      h('thead', null, h('tr', null, p.columns.map(function (c) {
        var on = sort && sort.key === c.key
        return h('th', { key: c.key, scope: 'col', className: c.number ? 'num' : undefined, 'aria-sort': on ? (sort.desc ? 'descending' : 'ascending') : undefined },
          c.sort === false ? c.label : h('button', { type: 'button', className: 'ss-sort', 'data-on': on ? '' : undefined, onClick: function () { setSort({ key: c.key, desc: on ? !sort.desc : false }) } }, c.label, on && h('span', { 'aria-hidden': true }, sort.desc ? '↓' : '↑')))
      }))),
      h('tbody', null, shown.map(function (r, i) {
        return h('tr', { key: r.id != null ? r.id : i }, p.columns.map(function (c) { return h('td', { key: c.key, className: c.number ? 'num' : undefined }, c.render ? c.render(r) : r[c.key] == null ? '' : r[c.key]) }))
      })))),
      rows.length > size && h('div', { className: 'ss-more' }, all ? 'Showing all ' + rows.length + '.' : 'Showing ' + size + ' of ' + rows.length + '.', h(Button, { size: 'sm', onClick: function () { setAll(!all) } }, all ? 'Show fewer' : 'Show all')))
  }

  function RowList(p) {
    return h('ul', { className: 'ss-rows' }, p.rows.map(function (r, i) {
      return h('li', { key: r.id != null ? r.id : i }, h('span', { className: 'grow' }, r.label, r.sub && h('span', { className: 'sub' }, r.sub)), r.tag, r.value != null && h('span', { className: 'fig' }, r.value))
    }))
  }

  function KeyValue(p) {
    var rows = p.rows.filter(function (r) { return r[1] != null && r[1] !== '' })
    return h('dl', { className: 'ss-kv' }, rows.map(function (r) { return h(R.Fragment, { key: r[0] }, h('dt', null, r[0]), h('dd', null, r[1])) }))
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
        parts.map(function (x) { return h('span', { key: x.label, style: { flexGrow: x.value, background: color(x) } }) })),
      h('div', { className: 'ss-legend', 'aria-hidden': true }, parts.map(function (x) { return h('span', { key: x.label }, h('i', { className: 'ss-swatch', style: { background: color(x) } }), x.label, h('b', null, format(x.value))) }), p.total && h('span', null, p.total)))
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
    return h('div', { className: 'ss-banner ss-' + t, role: t === 'bad' ? 'alert' : 'status' }, h(Icon, { name: TONE_ICON[t] }), h('p', null, p.children), p.action)
  }

  function Note(p) {
    return h('div', { className: 'ss-note', role: p.tone === 'bad' ? 'alert' : 'status' }, p.tone && h(Icon, { name: TONE_ICON[p.tone] }), h('span', null, p.children), p.onUndo && h('button', { type: 'button', onClick: p.onUndo }, 'Undo'))
  }

  function Dialog(p) {
    var ref = R.useRef(null), id = R.useId()
    R.useEffect(function () {
      var d = ref.current
      if (p.still || !d) return
      if (p.open && !d.open) d.showModal()
      if (!p.open && d.open) d.close()
    }, [p.open, p.still])
    return h('dialog', { ref: ref, className: cx('ss-dialog', p.still && 'ss-dialog-still'), open: p.still ? true : undefined, 'aria-labelledby': id, onClose: p.onClose },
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
    /* taken off the page while open: close first, so focus goes back where it came from */
    R.useLayoutEffect(function () {
      var d = ref.current
      return function () { if (!p.still && d && d.open) d.close() }
    }, [])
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
    return h('div', { className: 'ss-empty' }, p.icon && h(Icon, { name: p.icon, size: 28 }), h('p', null, p.children), p.action)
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
  var plain = function (n) { return n.toLocaleString('en-US') }
  function ticksFor(lo, hi) {
    var raw = (hi - lo) / 3 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p, step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p, out = []
    for (var v = Math.floor(lo / step) * step; v < hi + step * .999; v += step) out.push(+v.toFixed(10))
    return out
  }
  function legend(items) { return h('div', { className: 'ss-legend' }, items.map(function (s) { return h('span', { key: s.label }, h('i', { className: 'ss-swatch', style: { background: 'var(--data-' + s.color + ')' } }), s.label) })) }
  function hidden(caption, labels, series, f) {
    return h('div', { className: 'ss-sr' }, h('table', null, h('caption', null, caption), h('thead', null, h('tr', null, h('td', null), series.map(function (s) { return h('th', { key: s.label, scope: 'col' }, s.label) }))),
      h('tbody', null, labels.map(function (l, i) { return h('tr', { key: i }, h('th', { scope: 'row' }, l), series.map(function (s) { return h('td', { key: s.label }, s.values[i] == null ? '' : f(s.values[i])) })) }))))
  }
  var COLORS = ['blue', 'orange', 'violet', 'teal', 'green', 'slate', 'pink', 'neutral']
  var named = function (series) { return series.map(function (s, i) { return Object.assign({ color: COLORS[i % 8] }, s) }) }

  function chart(p, bars) {
    var w = useWidth(), W = w[1], H = p.height || 180, f = p.format || plain, series = named(p.series), n = p.labels.length
    var hv = R.useState(null), hover = hv[0], setHover = hv[1]
    var tops = [], lows = [0]
    p.labels.forEach(function (_, i) {
      var vs = series.map(function (s) { return s.values[i] }).filter(function (v) { return v != null })
      if (bars) tops.push(vs.reduce(function (a, b) { return a + b }, 0)); else { tops = tops.concat(vs); lows = lows.concat(vs) }
    })
    if (p.limit != null) tops.push(p.limit)
    var lo = bars || !p.fit ? 0 : Math.min.apply(null, lows.slice(1)), t = ticksFor(lo, Math.max.apply(null, tops)), lo2 = t[0], hi = t[t.length - 1]
    var left = 10 + 7 * Math.max.apply(null, t.map(function (v) { return f(v).length })), right = 8, top = 18, bottom = 22
    var pw = Math.max(10, W - left - right), band = pw / (bars ? n : Math.max(1, n - 1))
    var X = function (i) { return left + (bars ? (i + .5) * band : i * band) }
    var Y = function (v) { return top + (H - top - bottom) * (1 - (v - lo2) / (hi - lo2)) }
    var every = Math.ceil(n / Math.max(1, Math.floor(pw / (12 + (bars ? 7 : 11) * Math.max.apply(null, p.labels.map(function (l) { return l.length }))))))
    var move = function (e) { var x = e.clientX - e.currentTarget.getBoundingClientRect().left - left, i = bars ? Math.floor(x / band) : Math.round(x / band); setHover(i >= 0 && i < n ? i : null) }
    var key = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); setHover(function (o) { return Math.max(0, Math.min(n - 1, (o == null ? (d > 0 ? -1 : n) : o) + d)) }) } }
    var marks = []
    if (bars) p.labels.forEach(function (_, i) {
      var at = 0, bw = Math.max(3, Math.min(44, band * .66))
      series.forEach(function (s, k) {
        var v = s.values[i]; if (!v) return
        var y0 = Y(at), y1 = Y(at + v), last = !series.slice(k + 1).some(function (z) { return z.values[i] }), r = last ? Math.min(3, y0 - y1) : 0, x = X(i) - bw / 2
        marks.push(h('path', { key: i + s.label, fill: 'var(--data-' + s.color + ')', d: 'M' + x + ',' + (y0 - (k ? 1 : 0)) + 'V' + (y1 + r) + 'q0,' + -r + ' ' + r + ',' + -r + 'h' + (bw - 2 * r) + 'q' + r + ',0 ' + r + ',' + r + 'V' + (y0 - (k ? 1 : 0)) + 'Z' }))
        at += v
      })
    })
    else series.forEach(function (s) {
      var d = '', pen = false
      s.values.forEach(function (v, i) { if (v == null) { pen = false; return } d += (pen ? 'L' : 'M') + X(i) + ',' + Y(v); pen = true })
      marks.push(h('path', { key: s.label, d: d, fill: 'none', stroke: 'var(--data-' + s.color + ')', strokeWidth: 2, strokeLinejoin: 'round' }))
      if (hover != null && s.values[hover] != null) marks.push(h('circle', { key: s.label + 'c', cx: X(hover), cy: Y(s.values[hover]), r: 4, fill: 'var(--data-' + s.color + ')', stroke: 'var(--surface)', strokeWidth: 2 }))
    })
    var li = n - 1, lastTotal = bars ? series.reduce(function (a, s) { return a + (s.values[li] || 0) }, 0) : series[0].values[li]
    return h('div', { className: 'ss-chart', ref: w[0] },
      h('svg', { height: H, role: 'img', 'aria-label': p.label, tabIndex: 0, onMouseMove: move, onMouseLeave: function () { setHover(null) }, onKeyDown: key, onBlur: function () { setHover(null) } },
        t.map(function (v) { return h('g', { key: v }, h('line', { x1: left, x2: W - right, y1: Y(v), y2: Y(v), className: v === 0 ? 'axis' : 'gridline' }), h('text', { x: left - 8, y: Y(v) + 4, textAnchor: 'end' }, f(v))) }),
        bars && hover != null && h('rect', { x: left + hover * band, y: top, width: band, height: H - top - bottom, fill: 'var(--sunken)' }),
        marks,
        p.limit != null && h('g', null, h('path', { className: 'limit', d: 'M' + left + ',' + Y(p.limit) + 'H' + (W - right) }), h('text', { x: left + 4, y: Y(p.limit) - 6 }, p.limitLabel)),
        lastTotal != null && h('text', { className: 'val', x: bars ? X(li) : W - right, y: Y(lastTotal) + (!bars && series[0].values[li - 1] > lastTotal && Y(lastTotal) + 20 < H - bottom ? 18 : -7), textAnchor: bars ? 'middle' : 'end' }, f(lastTotal)),
        p.labels.map(function (l, i) { return (li - i) % every === 0 && h('text', { key: i, x: X(i), y: H - 5, textAnchor: bars ? 'middle' : i === 0 ? 'start' : i === li ? 'end' : 'middle' }, l) })),
      hover != null && h('div', { className: 'ss-tip', style: { left: Math.max(0, Math.min(W - 150, X(hover) + 10)) } }, h('strong', null, p.labels[hover]), series.map(function (s) { return s.values[hover] != null && h('div', { key: s.label }, h('i', { className: 'ss-swatch', style: { background: 'var(--data-' + s.color + ')' } }), s.label + ' ' + f(s.values[hover])) })),
      series.length > 1 && legend(series), hidden(p.label, p.labels, series, f))
  }
  function BarChart(p) { return chart(p, true) }
  function LineChart(p) { return chart(p, false) }

  /* Shows one example in all three styles, following the page's light or dark. Used by the previews. */
  function ThreeStyles(p) {
    var mode = function () { return /-dark$/.test(document.documentElement.getAttribute('data-theme') || '') ? 'dark' : 'light' }
    var s = R.useState(mode)
    R.useEffect(function () { var o = new MutationObserver(function () { s[1](mode()) }); o.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); return function () { o.disconnect() } }, [])
    return h('div', { style: { display: 'grid', gridTemplateColumns: p.stacked ? 'minmax(0,1fr)' : 'repeat(3,minmax(0,1fr))' } }, [['paper', 'Paper', 'pine'], ['crisp', 'Crisp', 'azure'], ['soft', 'Soft', 'coral']].map(function (x) {
      return h('div', { key: x[0], 'data-theme': x[0] + '-' + s[0], 'data-accent': x[2], style: { padding: 16, minWidth: 0 } }, h('div', { className: 'ss-hint', style: { marginBottom: 10 } }, x[1]), h(p.example))
    }))
  }

  window.Stylesheet = { Icon: Icon, Button: Button, IconButton: IconButton, Confirm: Confirm, Segmented: Segmented, Chip: Chip, Field: Field, Checkbox: Checkbox, AppShell: AppShell, PageHeader: PageHeader, Panel: Panel, Tabs: Tabs, DataTable: DataTable, RowList: RowList, KeyValue: KeyValue, Stat: Stat, Meter: Meter, Choice: Choice, Key: Key, ActionBar: ActionBar, SplitBar: SplitBar, Ring: Ring, BarChart: BarChart, LineChart: LineChart, Tag: Tag, Banner: Banner, Note: Note, Dialog: Dialog, EmptyState: EmptyState, Switch: Switch, Sheet: Sheet, Well: Well, Dot: Dot, Progress: Progress, ThreeStyles: ThreeStyles, iconNames: Object.keys(ICONS) }
})()

export const { Icon, Button, IconButton, Confirm, Segmented, Choice, Key, Chip, Field, Checkbox, AppShell, PageHeader, ActionBar, Panel, Tabs, DataTable, RowList, KeyValue, Stat, Meter, SplitBar, Ring, BarChart, LineChart, Tag, Banner, Note, Dialog, EmptyState, Switch, Progress, Dot, Well, Sheet } = window.Stylesheet
