<script>
  import Slot from './Slot.svelte'
  import { cx, pressedOutside } from './util.js'
  let { open = $bindable(), onClose, title, actions, still, closeOutside, children } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let dialog = $state()
  let from // what had focus when it opened
  $effect(() => {
    if (still || !dialog) return
    if (open && !dialog.open) { from = document.activeElement; dialog.showModal() }
    if (!open && dialog.open) dialog.close()
  })
  /* taken off the page while open: Svelte has removed it by now, so give focus back by hand */
  $effect(() => {
    const d = dialog
    return () => {
      if (!d?.open || d.isConnected) return
      d.close()
      if (from?.isConnected && document.activeElement === document.body) from.focus()
    }
  })
  function closed() {
    if (!dialog) return // it was taken off the page
    if (!dialog.open) open = false // unless it was opened again before this event arrived
    onClose?.()
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialog} class={cx('ss-dialog', still && 'ss-dialog-still')} open={still ? true : undefined} aria-labelledby={id} onclose={closed} onmousedown={(e) => { if (closeOutside && pressedOutside(e, dialog)) { e.preventDefault(); dialog.close() } }}><h2 {id}><Slot x={title} /></h2>{@render children?.()}<div class="ss-dialog-actions"><Slot x={actions} /></div></dialog>
