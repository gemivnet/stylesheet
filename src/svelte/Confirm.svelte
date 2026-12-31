<script>
  import { tick, untrack } from 'svelte'
  import { askFocus } from '../behavior.mjs'
  import Button from './Button.svelte'
  import Slot from './Slot.svelte'
  let { question, action, onConfirm, size, defaultAsking, disabled, icon, label, children } = $props()
  const uid = $props.id()
  const id = uid + '_'
  let asking = $state(untrack(() => !!defaultAsking))
  const ask = (on) => { asking = on; tick().then(() => askFocus(id, on)) }
</script>

{#if !asking}<Button {id} variant="danger" className={icon && !children ? 'ss-btn-icon' : undefined} {size} {icon} {disabled} aria-label={label} onclick={() => ask(true)}>{@render children?.()}</Button>{:else}<span class="ss-confirm" role="group" {id} aria-labelledby={id + 'q'}><span id={id + 'q'}><Slot x={question} /></span><Button variant="delete" {size} onclick={() => { ask(false); onConfirm?.() }}><Slot x={action} /></Button><Button {size} onclick={() => ask(false)}>Cancel</Button></span>{/if}
