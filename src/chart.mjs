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
export { chartShape, plain }
