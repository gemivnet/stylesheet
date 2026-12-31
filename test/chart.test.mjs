// The numbers a chart is drawn from, where they used to go wrong.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { accepts, addNote, rowKeys } from '../src/behavior.mjs'
import { chartShape } from '../src/chart.mjs'

const chart = (values, more = {}, bars = false) => chartShape({ labels: values[0].map((_, i) => 'l' + i), series: values.map((v, i) => ({ label: 's' + i, values: v })), ...more }, 400, bars)
const ys = (d) => [...d.matchAll(/V([-\d.]+)/g)].map((m) => +m[1])

test('bars below zero hang from the zero line', () => {
  const c = chart([[10, -5], [4, -5]], {}, true), zero = c.Y(0)
  assert.ok(c.ticks[0].v <= -10)
  assert.ok(zero < c.H - c.bottom)
  assert.ok(ys(c.marks[2].d).every((y) => y >= zero))
  assert.ok(ys(c.marks[3].d)[0] > c.Y(-4.9))
  assert.equal(c.value.text, '-10')
})
test('a value alone gets a dot, a line does not', () => {
  assert.deepEqual(chart([[5, null, 9, 10]]).marks[0].dots.map((d) => d.i), [0])
  const one = chart([[7]])
  assert.equal(one.marks[0].dots[0].x, one.value.x)
  assert.equal(one.at(3), 0)
})
test('no figure when there is no last value', () => {
  assert.equal(chart([[5, null]]).value, null)
  assert.equal(chart([[5, null]], {}, true).value, null)
  assert.equal(chart([[5, 0]], {}, true).value.text, '0')
})
test('the limit is always on the chart', () => {
  const c = chart([[50, 60]], { fit: true, limit: 10, limitLabel: 'goal' })
  assert.ok(c.limit.y <= c.H - c.bottom && c.limit.y >= c.top)
})
test('the last label stays inside', () => {
  const c = chart([Array(12).fill(1)], { labels: Array(12).fill('December 2026') }, true), l = c.names.at(-1)
  assert.ok(l.x + l.text.length * 3.2 <= c.W)
})
test('an error note is not pushed out', () => {
  let list = []
  for (const [id, tone] of [[1, 'bad'], [2], [3], [4], [5]]) list = addNote(list, { id, tone })
  assert.deepEqual(list.map((n) => n.id), [1, 4, 5])
  list = [1, 2, 3].reduce((l, id) => addNote(l, { id, tone: 'bad' }), [])
  assert.deepEqual(addNote(list, { id: 4 }).map((n) => n.id), [1, 2, 3, 4])
})
test('the same note again replaces the first', () => {
  const list = ['a', 'b', 'a'].reduce((l, text, id) => addNote(l, { id, text, tone: 'bad' }), [])
  assert.deepEqual(list.map((n) => n.id), [1, 2])
  assert.equal(addNote([{ id: 1, text: 'Gone', onUndo() {} }], { id: 2, text: 'Gone', onUndo() {} }).length, 2)
})
test('rows that share an id get their own keys', () => assert.equal(new Set(rowKeys([{ id: 1 }, { id: 1 }, {}, { id: 1 }])).size, 4))
test('dropped files follow accept', () => {
  const f = { name: 'Scan.PDF', type: 'application/pdf' }
  assert.ok(accepts(f, '.pdf') && accepts(f, 'image/*, application/pdf') && accepts(f))
  assert.ok(!accepts(f, 'image/*') && !accepts(f, '.csv'))
})
