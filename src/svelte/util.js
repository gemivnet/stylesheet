export const cx = (...names) => names.filter(Boolean).join(' ')
export const TONE_ICON = { good: 'check', warn: 'bell', bad: 'close', info: 'info' }
export const opt = (o) => (typeof o === 'string' ? { value: o, label: o } : o)
/* a number in a style is pixels, as in React */
export const px = (v) => (typeof v === 'number' && v !== 0 ? v + 'px' : v)
export const wrap = (at, d, n) => (n ? (at + d + n) % n : 0)
const plainText = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function matching(items, text) {
  const q = plainText(text).split(/\s+/).filter(Boolean)
  return items.filter((i) => {
    const t = plainText(i.label + ' ' + (i.sub || '') + ' ' + (i.group || ''))
    return q.every((w) => t.indexOf(w) >= 0)
  })
}
/* A snippet and a function returning a string are both functions. A compiled snippet that takes a row has two or more
   parameters (where to draw, then the row), or in dev mode is `(node, ...args)`; a string function has only the row.
   Function.prototype.toString, because Svelte makes a dev snippet's own toString throw. */
export const isSnippet = (f) => /^(?:async\s+)?(?:function\b\s*)?[$\w]*\s*\(\s*[$\w]+\s*,/.test(Function.prototype.toString.call(f))
/* For anything that hangs under a button: outside press, Escape, and focus back to the button. Returns the cleanup. */
export function closeOnOutside(box, button, close) {
  const out = (e) => { if (box && !box.contains(e.target)) close() }
  const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); button?.focus() } }
  document.addEventListener('pointerdown', out)
  document.addEventListener('keydown', esc, true)
  return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc, true) }
}
