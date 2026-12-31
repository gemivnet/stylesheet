<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  let { icon, action, children } = $props()
</script>

<div class="ss-empty">{#if icon}<Icon name={icon} size={28} />{/if}<div class="ss-said">{@render children?.()}</div><Slot x={action} /></div>
