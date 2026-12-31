<script>
  import Slot from './Slot.svelte'
  import { cx } from './util.js'
  let { open = $bindable(), onClose, title, actions, still, children } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let dialog = $state()
  $effect(() => {
    if (still || !dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  })
  function closed() {
    if (!dialog.open) open = false // unless it was opened again before this event arrived
    onClose?.()
  }
</script>

<dialog bind:this={dialog} class={cx('ss-dialog', still && 'ss-dialog-still')} open={still ? true : undefined} aria-labelledby={id} onclose={closed}><h2 {id}><Slot x={title} /></h2>{@render children?.()}<div class="ss-dialog-actions"><Slot x={actions} /></div></dialog>
