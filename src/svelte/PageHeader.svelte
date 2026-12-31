<script>
  import Slot from './Slot.svelte'
  let { title, actions, children } = $props()
</script>

<header class="ss-pagehead"><div><h1><Slot x={title} /></h1>{#if children}<p>{@render children()}</p>{/if}</div>{#if actions}<div class="ss-row"><Slot x={actions} /></div>{/if}</header>
