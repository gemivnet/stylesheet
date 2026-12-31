<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  let { icon, action, children } = $props()
</script>

<div class="ss-empty">{#if icon}<Icon name={icon} size={28} />{/if}<p>{@render children?.()}</p><Slot x={action} /></div>
