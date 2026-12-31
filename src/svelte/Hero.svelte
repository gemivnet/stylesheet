<script>
  import Slot from './Slot.svelte'
  let { label, value, note, tag, children } = $props()
</script>

<div class="ss-hero-wrap"><section class="ss-hero"><div class="ss-hero-head"><span>{label}</span><Slot x={tag} /></div><div class="ss-hero-value"><Slot x={value} /></div>{#if note}<p class="ss-hero-note"><Slot x={note} /></p>{/if}{#if children}<div class="ss-hero-body">{@render children()}</div>{/if}</section></div>
