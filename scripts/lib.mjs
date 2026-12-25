import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
export const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')
export const write = (p, s) => { const f = path.join(root, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s) }
export const tokens = JSON.parse(read('tokens.json'))
export const themes = tokens.color.themes.map((t) => t.id)
export const accents = tokens.color.tokens.map((t) => t.name).filter((n) => /^accent-(?!ink|soft)/.test(n)).map((n) => n.slice(7))
