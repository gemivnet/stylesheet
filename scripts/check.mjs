// Contrast: text 4.5:1, control borders and chart marks 3:1, in every theme and accent. Exits 1 on any miss.
import { tokens, themes, accents, read } from './lib.mjs'
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
const lum = (c) => c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const mix = (a, b, p) => a.map((v, i) => v * p + b[i] * (1 - p))
const value = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value]))
const seen = new Set(), dupes = Object.keys(value).length !== tokens.color.tokens.length
let pairs = 0; const misses = dupes ? ['duplicate color names'] : []
for (const t of themes) {
  const v = (n) => { if (!value[n]?.[t]) throw new Error(`${n} has no ${t} value`); return rgb(value[n][t]) }
  const need = (a, b, min, name) => { pairs++; seen.add(name); const r = ratio(a, b); if (r < min) misses.push(`${t}: ${name} ${r.toFixed(2)} < ${min}`) }
  const on = (text, grounds, min = 4.5) => grounds.forEach((g) => need(v(text), v(g), min, `${text} on ${g}`))
  for (const n of ['ink', 'ink-2', 'muted']) on(n, ['page', 'surface', 'sunken'])
  for (const s of ['good', 'warn', 'bad', 'info']) { on(`${s}-ink`, ['page', 'surface', `${s}-soft`]); on('ink', [`${s}-soft`]) }
  on('surface', ['bad-ink', 'ink']); on('ink-2', ['surface']); need(v('ink'), mix(v('ink'), v('surface'), 0.09), 4.5, 'ink on a raised button')
  on('line-strong', ['page', 'surface', 'sunken'], 3)
  Object.keys(value).filter((n) => n.startsWith('data-')).forEach((n) => on(n, ['surface'], 3))
  for (const a of ['', ...accents.map((x) => `-${x}`)]) {
    on(`on-accent${a}`, [`accent${a}`]); on(`accent-ink${a}`, ['page', 'surface', 'sunken'])
    need(v(`accent-ink${a}`), mix(v(`accent-ink${a}`), v('surface'), 0.12), 4.5, `accent-ink${a} on its soft`)
    const ground = mix(v(`accent-ink${a}`), v('page'), 0.025) // the tinted page
    for (const n of ['ink', 'ink-2', 'muted', `accent-ink${a}`, 'good-ink', 'warn-ink', 'bad-ink', 'info-ink']) need(v(n), ground, 4.5, `${n} on the ${a || '-blue'} page`)
    need(v('line-strong'), ground, 3, `line-strong on the ${a || '-blue'} page`)
    if (a) { on(`on-hero${a}`, [`hero${a}`]); need(mix(v(`on-hero${a}`), v(`hero${a}`), 0.84), v(`hero${a}`), 4.5, `hero note${a}`)
      // what sits in a Hero: buttons, chips, segments, fields, chart shades
      const hero = v(`hero${a}`), over = v(`on-hero${a}`)
      for (const [name, share] of [['button', 0.12], ['sunken', 0.18]]) need(over, mix(over, hero, share), 4.5, `ink on a ${name} in the hero${a}`)
      need(mix(over, hero, 0.62), hero, 3, `chart shade in the hero${a}`)
    }
  }
}
console.log(`${pairs} pairs checked, ${misses.length} below the floor`)
if (misses.length) { console.error(misses.join('\n')); process.exit(1) }

// The device's dark mode must not outrank an app's accent: that rule may weigh no more than [data-accent].
if (/:root:not\(/.test(read('dist/stylesheet.css'))) { console.log('FAIL :root:not(...) outranks [data-accent]; use :root:where(:not(...))'); process.exitCode = 1 }
