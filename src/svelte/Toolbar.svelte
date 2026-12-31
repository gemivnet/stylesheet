<script>
  import Slot from './Slot.svelte'
  let { label, end, children } = $props()
</script>

<div class="ss-toolbar" role="group" aria-label={label}>{@render children?.()}{#if end}<div class="end"><Slot x={end} /></div>{/if}</div>
