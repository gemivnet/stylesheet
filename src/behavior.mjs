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
export { floatBox, closeBox, describe, tipOn, tipOff, addNote, askFocus, liftNotes, pressedOutside, plainPress, rowKeys, accepts }
