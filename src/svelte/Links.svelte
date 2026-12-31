<!-- Internal: the links of NavBar and BottomBar. -->
<script>
  import Icon from './Icon.svelte'
  import { plainPress } from './util.js'
  let { nav, icons, onSelect } = $props()
</script>

{#each nav as n}<a href={n.href} onclick={onSelect ? (e) => { if (plainPress(e)) { e.preventDefault(); onSelect(n) } } : undefined} aria-current={n.current ? 'page' : undefined}>{#if icons && n.icon}<Icon name={n.icon} />{/if}{#if icons}<span>{n.label}</span>{:else}{n.label}{/if}{#if n.count != null}<span class="ss-count">{n.count}</span>{/if}</a>{/each}
