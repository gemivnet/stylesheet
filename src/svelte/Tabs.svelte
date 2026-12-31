<script>
  import { plainPress } from './util.js'
  let { label, tabs, onSelect } = $props()
</script>

<nav class="ss-tabs" aria-label={label || 'Sections'}>{#each tabs as t}<a href={t.href} aria-current={t.current ? 'page' : undefined} onclick={onSelect ? (e) => { if (plainPress(e)) { e.preventDefault(); onSelect(t) } } : undefined}>{t.label}{#if t.count != null}<span class="ss-count">{t.count}</span>{/if}</a>{/each}</nav>
