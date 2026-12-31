<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  import { plainPress, px } from './util.js'
  let { name, logo, home, nav, onSelect, minHeight, children } = $props()
  let open = $state(false)
</script>

<div class="ss-shell"><div class="ss-shell-in" style={minHeight ? 'min-height:' + px(minHeight) : undefined}><aside class="ss-side" data-open={open ? '' : undefined}><div class="ss-side-top"><a class="ss-brand" href={home || '#'}><Slot x={logo} /><Slot x={name} /></a><button type="button" class="ss-btn ss-menu-btn" aria-expanded={open} onclick={() => (open = !open)}>Menu</button></div><nav class="ss-nav" aria-label="Main">{#each nav as n}<a href={n.href} onclick={onSelect ? (e) => { if (plainPress(e)) { e.preventDefault(); onSelect(n); open = false } } : undefined} aria-current={n.current ? 'page' : undefined}>{#if n.icon}<Icon name={n.icon} />{/if}{n.label}{#if n.count != null}<span class="ss-count">{n.count}</span>{/if}</a>{/each}</nav></aside><main class="ss-main">{@render children?.()}</main></div></div>
