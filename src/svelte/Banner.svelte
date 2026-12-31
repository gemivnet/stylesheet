<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  import { TONE_ICON } from './util.js'
  let { tone, action, children } = $props()
  let t = $derived(tone || 'info')
</script>

<div class={'ss-banner ss-' + t} role={t === 'bad' ? 'alert' : 'status'}><Icon name={TONE_ICON[t]} /><div class="ss-said">{@render children?.()}</div><Slot x={action} /></div>
