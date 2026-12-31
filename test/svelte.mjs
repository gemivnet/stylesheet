// Bundles Svelte sources for node with esbuild, compiling .svelte and .svelte.js on the way. Nothing is written to disk.
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { compile, compileModule } from 'svelte/compiler'

export const warnings = []
const svelte = (generate) => ({
  name: 'svelte',
  setup(b) {
    b.onLoad({ filter: /\.svelte(\.js)?$/ }, ({ path }) => {
      const source = fs.readFileSync(path, 'utf8')
      const module = path.endsWith('.js')
      const out = (module ? compileModule : compile)(source, { generate, filename: path, css: 'injected' })
      if (!module) warnings.push(...out.warnings.filter((w) => path.includes('/src/')).map((w) => `${path}: ${w.code}`))
      return { contents: out.js.code, loader: 'js' }
    })
  },
})

export async function load(code) {
  const out = await build({ stdin: { contents: code, resolveDir: fileURLToPath(new URL('.', import.meta.url)), loader: 'js' }, bundle: true, write: false, format: 'esm', platform: 'node', plugins: [svelte('server')], logLevel: 'error' })
  return import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].contents).toString('base64'))
}

/** For the browser: one script. */
export async function bundle(code) {
  const out = await build({ stdin: { contents: code, resolveDir: fileURLToPath(new URL('.', import.meta.url)), loader: 'js' }, bundle: true, write: false, format: 'iife', platform: 'browser', conditions: ['svelte'], define: { 'process.env.NODE_ENV': '"development"' }, plugins: [svelte('client')], logLevel: 'error' })
  return out.outputFiles[0].text
}
