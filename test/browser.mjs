// The same steps on the React and the Svelte page, in a real browser: where boxes open, what Escape closes, where focus
// goes. CHROME is the browser's path; without it the installed Google Chrome is used.
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { bundle } from './svelte.mjs'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const css = fs.readFileSync(here('../dist/stylesheet.css'), 'utf8')
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' })
let fails = 0
async function run(kind, code) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } }), page = await context.newPage()
  page.setDefaultTimeout(4000)
  const is = (what, got, want = true) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) { fails++; console.log(`FAIL ${kind}: ${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`) } }
  page.on('pageerror', (e) => is('no page error: ' + e.stack.split('\n').slice(0, 6).join(' | '), false))
  page.on('console', (m) => { if (['warning', 'error'].includes(m.type())) is('quiet console: ' + m.text(), false) })
  await page.setContent(`<!doctype html><html data-theme="light"><head><style>${css}</style></head><body><div id="app" class="ss-page"></div></body></html>`)
  await page.addScriptTag({ content: code })
  await page.locator('#tipped').waitFor().catch(() => is('the page draws', false))
  const btn = (n) => page.getByRole('button', { name: n, exact: true }), key = (k) => page.keyboard.press(k), rest = () => page.waitForTimeout(80)
  const text = (id) => page.textContent('#' + id), focus = () => page.evaluate(() => document.activeElement.id || document.activeElement.getAttribute('aria-label') || document.activeElement.textContent)
  const openBox = page.locator('.ss-pop-box:popover-open'), sideways = () => page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  /* on the screen, and on top of whatever is there */
  const seen = (l) => l.last().evaluate((el) => { const r = el.getBoundingClientRect(), on = (x, y) => el.contains(document.elementFromPoint(x, y)); return r.width > 0 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && on(r.left + 12, r.top + 12) && on(r.right - 12, r.bottom - 12) })
  const step = async (name, f) => { try { await f() } catch (e) { is(name + ': ' + e.message.split('\n')[0], false) } }

  await step('row menu', async () => {
    await btn('Row 1').nth(1).click(); is('a menu in a scrolling table is not cut off', await seen(openBox)); is('menu takes focus', await focus(), 'one')
    await key('ArrowDown'); is('skips what is disabled', await focus(), 'two'); await key('Enter'); is('menu runs and gives focus back', [await text('log'), await focus()], ['two,', 'Row 1'])
  })
  await step('edges', async () => {
    await btn('Edge').click(); is('a popover at the right edge stays on the screen', await seen(openBox))
    const inner = page.getByRole('combobox', { name: 'Inner' })
    await inner.click(); is('a combobox in it opens over it', await seen(openBox)); await key('Escape'); await rest(); is('Escape closes the combobox only', [await inner.getAttribute('aria-expanded'), await btn('Edge').getAttribute('aria-expanded')], ['false', 'true'])
    await key('Escape'); await rest(); is('then the popover', [await openBox.count(), await focus()], [0, 'Edge'])
    await btn('Edge').click(); await page.locator('#tipped').focus(); await rest(); is('focus leaving closes it', await openBox.count(), 0)
    await btn('Low').scrollIntoViewIfNeeded(); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await btn('Low').click(); is('a menu near the bottom stays on the screen', await seen(openBox)); await key('Escape')
    await page.evaluate(() => scrollTo(0, 0))
  })
  await step('dialog', async () => {
    await page.click('#opendlg'); await btn('In dialog').click(); is('menu in a dialog', await seen(openBox)); await key('Escape'); await rest()
    const d = page.locator('dialog', { hasText: 'Ask' }), isOpen = () => d.evaluate((x) => x.open)
    is('Escape in a menu leaves the dialog open', [await openBox.count(), await isOpen(), await text('log')], [0, true, 'two,'])
    const who = page.getByRole('combobox', { name: 'Who' })
    await who.click(); is('combobox in a dialog', await seen(openBox)); is('says the list is cut', (await openBox.textContent()).includes('The first 50 of 80'))
    for (let i = 0; i < 30; i++) await key('ArrowDown')
    is('the arrow choice stays in view', await page.locator('.ss-pop-box [aria-selected="true"]').evaluate((el) => { const a = el.getBoundingClientRect(), b = el.parentNode.getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1 }))
    await key('Enter'); await rest(); is('picks, and selects the text', [await text('person'), await who.evaluate((el) => el.selectionEnd - el.selectionStart === el.value.length)], ['p30', true])
    await page.click('#err'); await page.waitForTimeout(250); is('a note shows over an open dialog', await seen(page.locator('.ss-note')))
    await btn('Close').last().click(); await rest(); is('and can be pressed', await page.locator('.ss-note').count(), 0)
    await page.click('#err'); await rest(); await d.click({ position: { x: 6, y: 6 } }); is('a press on the padding keeps it', await isOpen()); await page.mouse.click(4, 400); await page.waitForTimeout(300); is('a press outside closes it and gives focus back', [await isOpen(), await focus()], [false, 'opendlg'])
    is('the note goes back to the page', await page.locator('.ss-note').evaluate((n) => !n.closest('dialog') && !!n.closest('.ss-notes').matches(':popover-open')))
    await btn('Close').last().click()
    await page.click('#opendlg'); await page.click('#unmount'); await rest(); is('a dialog taken away gives focus back', await focus(), 'opendlg')
  })
  await step('palette', async () => { await page.click('#openpal'); await key('Enter'); await rest(); is('focus set by a command stays', await focus(), 'tipped') })
  await step('sheet', async () => { await page.click('#opensheet'); const w = page.getByRole('combobox', { name: 'Sheet who' }); await w.click(); await key('Escape'); await rest(); is('Escape in a combobox leaves the sheet', await page.locator('.ss-sheet').evaluate((d) => d.open)); await key('Escape'); await rest(); is('then closes it', await page.locator('.ss-sheet').evaluate((d) => d.open), false) })
  await step('files', async () => {
    await page.locator('.ss-drop').evaluate((el) => { const t = new DataTransfer(); t.items.add(new File(['x'], 'a.txt')); t.items.add(new File(['x'], 'b.pdf')); el.dispatchEvent(new DragEvent('drop', { dataTransfer: t, bubbles: true, cancelable: true })) })
    is('a drop follows accept', (await text('log')).endsWith(',b.pdf,'))
  })
  await step('hero', async () => {
    const colors = await page.locator('#inhero').evaluate((box) => {
      const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (v) => { c.clearRect(0, 0, 1, 1); c.fillStyle = v; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data] }
      const lum = (p) => p.slice(0, 3).map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
      const ground = (el) => { for (; el; el = el.parentElement) { const g = rgb(getComputedStyle(el).backgroundColor); if (g[3] === 255) return g } }
      return [...box.querySelectorAll(':scope > .ss-btn, .ss-seg button, .ss-chip, .ss-pop > .ss-btn')].map((el) => { const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(ground(el))]; return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) })
    })
    is('controls in a hero can be read', colors.length === 7 && colors.every((r) => r >= 4.5))
    await btn('Hero menu').click(); is('a menu out of a hero has the page colors', await openBox.evaluate((el) => getComputedStyle(el).backgroundColor === getComputedStyle(document.querySelector('.ss-bar')).backgroundColor)); await key('Escape')
  })
  await step('confirm', async () => {
    const said = () => page.evaluate(() => document.activeElement.textContent)
    await btn('Remove').focus(); await key('Enter'); await rest(); is('the question takes the focus, on Cancel', [await said(), await page.getByRole('group', { name: 'Delete it?' }).count()], ['Cancel', 1])
    await key('Enter'); await rest(); is('Cancel gives it back', await said(), 'Remove')
    await key('Enter'); await rest(); await btn('Yes').click(); await rest(); is('and only Yes does it', [(await text('log')).includes('gone'), await said()], [true, 'Remove'])
  })
  await step('menu bar', async () => {
    for (const width of [830, 900, 1000]) { await page.setViewportSize({ width, height: 700 }); is(`seven links clear the button at ${width}`, await page.evaluate(() => document.querySelector('.ss-bar-links').getBoundingClientRect().right <= document.getElementById('barbtn').getBoundingClientRect().left) && !(await sideways())) }
    await page.getByRole('navigation', { name: 'Main' }).first().getByRole('link', { name: 'Section Two' }).click(); is('onSelect instead of following the link', [await text('nav'), page.url().includes('#')], ['Section Two', false])
    await page.click('.ss-brand'); is('the name too', await text('nav'), 'Test app')
  })
  await step('phone', async () => {
    await page.setViewportSize({ width: 390, height: 700 }); is('no sideways scroll', await sideways(), false)
    await page.locator('#tipped').focus(); await rest(); is('a tooltip stays on the screen', await page.locator('[role="tooltip"]').evaluate((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth })); is('and is named on the control', await page.locator('#tipped').getAttribute('aria-describedby') === await page.locator('[role="tooltip"]').getAttribute('id'))
    await page.locator('#tipped').blur(); await rest(); is('and goes away', await page.locator('[role="tooltip"]').isVisible(), false)
    await btn('Menu').first().click(); await key('Escape'); await rest(); is('Escape closes the menu bar and keeps its place', [await btn('Menu').first().getAttribute('aria-expanded'), await focus()], ['false', 'Menu'])
  })
  await context.close()
}
const start = Date.now()
const [react, svelte] = await Promise.all([bundle(`import { mount } from './Page.js'; mount(document.getElementById('app'))`), bundle(`import Page from './Page.svelte'; import { mount } from 'svelte'; mount(Page, { target: document.getElementById('app') })`)])
await Promise.all([run('React', react), run('Svelte', svelte)])
await browser.close()
console.log(`${fails} failed, ${((Date.now() - start) / 1000).toFixed(1)} s`)
process.exit(fails ? 1 : 0)
