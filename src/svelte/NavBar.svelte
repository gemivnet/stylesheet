<script>
  import Links from './Links.svelte'
  import Slot from './Slot.svelte'
  import { plainPress } from './util.js'
  let { name, logo, home, nav, onSelect, children } = $props()
  let open = $state(false)
  let button = $state()
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
<header class="ss-bar" data-open={open ? '' : undefined} onkeydown={(e) => { if (e.key === 'Escape' && open && !e.defaultPrevented) { open = false; button.focus() } }}><a class="ss-brand" href={home || '/'} onclick={onSelect ? (e) => { if (plainPress(e)) { e.preventDefault(); open = false; onSelect({ label: name, href: home || '/' }) } } : undefined}><Slot x={logo} /><Slot x={name} /></a><nav class="ss-bar-links" aria-label="Main" onclick={(e) => { if (e.target.closest('a')) open = false }}><Links {nav} {onSelect} /></nav>{#if children}<div class="ss-bar-end">{@render children()}</div>{/if}<button bind:this={button} type="button" class="ss-btn ss-menu-btn" aria-expanded={open} onclick={() => (open = !open)}>Menu</button></header>
