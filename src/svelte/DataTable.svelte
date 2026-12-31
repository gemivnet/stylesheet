<script>
  import { untrack } from 'svelte'
  import Button from './Button.svelte'
  import EmptyState from './EmptyState.svelte'
  import { isSnippet, rowKeys } from './util.js'
  let { caption, columns, rows, defaultSort, pageSize, empty } = $props()
  let sort = $state.raw(untrack(() => defaultSort || null))
  let all = $state(false)
  let size = $derived(pageSize || 50)
  let sorted = $derived.by(() => {
    if (!sort) return rows
    const { key, desc } = sort
    return rows.slice().sort((x, y) => {
      const u = x[key], v = y[key]
      return (u == null) - (v == null) || (typeof u === 'number' && typeof v === 'number' ? u - v : String(u).localeCompare(String(v))) * (desc ? -1 : 1)
    })
  })
  const on = (c) => !!sort && sort.key === c.key
  let shown = $derived(all ? sorted : sorted.slice(0, size))
  let keys = $derived(rowKeys(shown))
</script>

{#if !sorted.length}<EmptyState>{empty || 'Nothing here yet.'}</EmptyState>{:else}<div class="ss-table-wrap"><table class="ss-table">{#if caption}<caption class="ss-sr">{caption}</caption>{/if}<thead><tr>{#each columns as c (c.key)}<th scope="col" class={c.number ? 'num' : undefined} aria-sort={on(c) ? (sort.desc ? 'descending' : 'ascending') : undefined}>{#if c.sort === false}{c.label}{:else}<button type="button" class="ss-sort" data-on={on(c) ? '' : undefined} onclick={() => (sort = { key: c.key, desc: on(c) ? !sort.desc : false })}>{c.label}{#if on(c)}<span aria-hidden="true">{sort.desc ? '↓' : '↑'}</span>{/if}</button>{/if}</th>{/each}</tr></thead><tbody>{#each shown as r, i (keys[i])}<tr>{#each columns as c (c.key)}<td class={c.number ? 'num' : undefined}>{#if !c.render}{r[c.key] == null ? '' : r[c.key]}{:else if isSnippet(c.render)}{@render c.render(r)}{:else}{c.render(r)}{/if}</td>{/each}</tr>{/each}</tbody></table></div>{#if sorted.length > size}<div class="ss-more">{all ? 'Showing all ' + sorted.length + '.' : 'Showing ' + size + ' of ' + sorted.length + '.'}<Button size="sm" onclick={() => (all = !all)}>{all ? 'Show fewer' : 'Show all'}</Button></div>{/if}{/if}
