<script>
  import { untrack } from 'svelte'
  import Button from './Button.svelte'
  import Slot from './Slot.svelte'
  let { question, action, onConfirm, size, defaultAsking, children } = $props()
  let asking = $state(untrack(() => !!defaultAsking))
</script>

{#if !asking}<Button variant="danger" {size} onclick={() => (asking = true)}>{@render children?.()}</Button>{:else}<span class="ss-confirm" role="group"><span><Slot x={question} /></span><Button variant="delete" {size} onclick={() => { asking = false; onConfirm?.() }}><Slot x={action} /></Button><Button {size} onclick={() => (asking = false)}>Cancel</Button></span>{/if}
