// Where everything in a chart goes, in pixels. No framework, no DOM: sheet.js and the Svelte charts both draw from it.
var plain = function (n) { return n.toLocaleString('en-US') }
function ticksFor(lo, hi) {
  var raw = (hi - lo) / 3 || 1, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p, step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p, out = []
  for (var v = Math.floor(lo / step) * step; v < hi + step * .999; v += step) out.push(+v.toFixed(10))
  return out
}
var COLORS = ['blue', 'orange', 'violet', 'teal', 'green', 'slate', 'pink', 'neutral']
function chartShape(p, W, bars) {
  var H = p.height || 180, f = p.format || plain, n = p.labels.length
  var series = p.series.map(function (s, i) { return Object.assign({ color: COLORS[i % 8] }, s) })
  var tops = [], lows = []
  p.labels.forEach(function (_, i) {
    var vs = series.map(function (s) { return s.values[i] }).filter(function (v) { return v != null })
    if (bars) tops.push(vs.reduce(function (a, b) { return a + b }, 0)); else { tops = tops.concat(vs); lows = lows.concat(vs) }
  })
  if (p.limit != null) tops.push(p.limit)
  if (!tops.length) tops.push(0)
  var lo = bars || !lows.length ? 0 : p.fit ? Math.min.apply(null, lows) : Math.min(0, Math.min.apply(null, lows))
  var t = ticksFor(lo, Math.max.apply(null, tops)), lo2 = t[0], hi = t[t.length - 1]
  if (hi === lo2) hi = lo2 + 1
  var left = 10 + 7 * Math.max.apply(null, t.map(function (v) { return f(v).length })), right = 8, top = 18, bottom = 22
  var pw = Math.max(10, W - left - right), band = pw / (bars ? Math.max(1, n) : Math.max(1, n - 1))
  var X = function (i) { return left + (bars ? (i + .5) * band : i * band) }
  var Y = function (v) { return top + (H - top - bottom) * (1 - (v - lo2) / (hi - lo2)) }
  var longest = Math.max.apply(null, [1].concat(p.labels.map(function (l) { return l.length })))
  var every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(pw / (12 + (bars ? 7 : 11) * longest)))))
  var marks = []
  if (bars) p.labels.forEach(function (_, i) {
    var at = 0, bw = Math.max(3, Math.min(44, band * .66))
    series.forEach(function (s, k) {
      var v = s.values[i]; if (!v) return
      var y0 = Y(at), y1 = Y(at + v), last = !series.slice(k + 1).some(function (z) { return z.values[i] }), r = last ? Math.max(0, Math.min(2, y0 - y1)) : 0, x = X(i) - bw / 2, foot = y0 - (k ? 1 : 0)
      marks.push({ key: i + s.label, color: s.color, d: 'M' + x + ',' + foot + 'V' + (y1 + r) + 'q0,' + -r + ' ' + r + ',' + -r + 'h' + (bw - 2 * r) + 'q' + r + ',0 ' + r + ',' + r + 'V' + foot + 'Z' })
      at += v
    })
  })
  else series.forEach(function (s) {
    var d = '', pen = false, first = null, end = null
    s.values.forEach(function (v, i) { if (v == null) { pen = false; return } d += (pen ? 'L' : 'M') + X(i) + ',' + Y(v); pen = true; if (first == null) first = i; end = i })
    var whole = first != null && s.values.slice(first, end + 1).every(function (v) { return v != null })
    marks.push({ key: s.label, color: s.color, d: d, area: series.length === 1 && whole ? d + 'L' + X(end) + ',' + (H - bottom) + 'L' + X(first) + ',' + (H - bottom) + 'Z' : null })
  })
  var li = n - 1, last = !n ? null : bars ? series.reduce(function (a, s) { return a + (s.values[li] || 0) }, 0) : series[0] ? series[0].values[li] : null
  return { W: W, H: H, f: f, series: series, n: n, ticks: t.map(function (v) { return { v: v, y: Y(v), text: f(v) } }), left: left, right: right, top: top, bottom: bottom, band: band, X: X, Y: Y, marks: marks,
    names: p.labels.map(function (l, i) { return { text: l, x: X(i), i: i, show: (li - i) % every === 0, anchor: bars ? 'middle' : i === 0 ? 'start' : i === li ? 'end' : 'middle' } }),
    value: last == null ? null : { text: f(last), x: bars ? X(li) : W - right, y: Y(last) + (!bars && series[0].values[li - 1] > last && Y(last) + 20 < H - bottom ? 18 : -7), anchor: bars ? 'middle' : 'end' },
    limit: p.limit == null ? null : { y: Y(p.limit), text: p.limitLabel },
    at: function (x) { var i = bars ? Math.floor((x - left) / band) : Math.round((x - left) / band); return i >= 0 && i < n ? i : null } }
}
export { chartShape, plain }
