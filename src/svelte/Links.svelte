<!-- Internal: the links of NavBar and BottomBar. -->
<script>
  import Icon from './Icon.svelte'
  let { nav, icons } = $props()
</script>

{#each nav as n (n.href + n.label)}<a href={n.href} aria-current={n.current ? 'page' : undefined}>{#if icons && n.icon}<Icon name={n.icon} />{/if}{#if icons}<span>{n.label}</span>{:else}{n.label}{/if}{#if n.count != null}<span class="ss-count">{n.count}</span>{/if}</a>{/each}
