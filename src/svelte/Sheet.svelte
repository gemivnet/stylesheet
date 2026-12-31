<!-- Controlled by `open`. With `onClose`, Close and Escape only ask: the sheet closes when open turns false, so a parent
     that says no keeps it open. Without `onClose` (plain bind:open) they set open to false. -->
<script>
  import IconButton from './IconButton.svelte'
  import Slot from './Slot.svelte'
  import { cx } from './util.js'
  let { open = $bindable(), onClose, title, modal, still, children } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let dialog = $state()
  let again = $state(0)
  let from // what had focus when the sheet opened
  $effect(() => {
    again
    const d = dialog, isOpen = !!open, isModal = !!modal
    if (still || !d) return
    if (d.open && (!isOpen || d.ssModal !== isModal)) d.close()
    if (isOpen && !d.open) {
      from = document.activeElement
      d.ssModal = isModal
      if (isModal) d.showModal()
      else d.show()
    }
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
  const ask = () => { if (onClose) onClose(); else open = false }
  const mine = (e) => e.target === dialog
  /* Escape on a modal sheet */
  function cancel(e) {
    if (mine(e) && e.cancelable) { e.preventDefault(); ask() }
  }
  /* closed by the browser and not by us (a second Escape, a form with method="dialog"): tell the parent, then follow it */
  function closed(e) {
    if (mine(e) && open && !dialog.open) { ask(); again++ }
  }
  /* Escape on a sheet that is not modal, while focus is in it */
  function keydown(e) {
    if (!modal && !still && e.key === 'Escape' && !e.defaultPrevented && e.target.closest('dialog') === dialog) { e.preventDefault(); ask() }
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialog} class={cx('ss-sheet', still && 'ss-sheet-still')} open={still ? true : undefined} aria-labelledby={id} oncancel={cancel} onclose={closed} onkeydown={keydown}><div class="ss-sheet-head"><h2 {id}><Slot x={title} /></h2><IconButton icon="close" label="Close" variant="ghost" onclick={ask} /></div>{@render children?.()}</dialog>
