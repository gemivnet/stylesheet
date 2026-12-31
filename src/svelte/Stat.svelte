<script>
  import Slot from './Slot.svelte'
  import { cx } from './util.js'
  let { label, value, hero, children } = $props()
</script>

<div class={cx('ss-stat', hero && 'ss-stat-hero')}><div class="ss-label">{label}</div><div class="ss-stat-value"><Slot x={value} /></div>{#if children}<div class="ss-hint">{@render children()}</div>{/if}</div>
