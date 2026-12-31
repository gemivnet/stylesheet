<!-- With `onClose` the parent decides whether it closes, as in React. Without it (plain bind:open) closing sets open. -->
<script>
  import Icon from './Icon.svelte'
  import { cx, matching, wrap } from './util.js'
  let { open = $bindable(), onClose, items, label, placeholder, max, still } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let dialog = $state()
  let from // what had focus when it opened
  let text = $state('')
  let at = $state(0)
  let found = $derived(matching(items, text).slice(0, max || 50))
  let now = $derived(Math.min(at, Math.max(0, found.length - 1)))
  const close = () => { if (onClose) onClose(); else open = false }
  /* closed first: closing gives focus back, and what is run may want to move it */
  const run = (i) => { if (!still) dialog.close(); close(); i.onSelect?.() }
  $effect(() => {
    if (still || !dialog) return
    if (open && !dialog.open) { text = ''; at = 0; from = document.activeElement; dialog.showModal() }
    if (!open && dialog.open) dialog.close()
  })
  $effect(() => {
    now; text
    const row = dialog?.querySelector('[aria-selected="true"]')
    if (row && !still) row.scrollIntoView({ block: 'nearest' })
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
  function keydown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = wrap(now, e.key === 'ArrowDown' ? 1 : -1, found.length) }
    else if (e.key === 'Enter' && found[now]) { e.preventDefault(); run(found[now]) }
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions, a11y_interactive_supports_focus -->
<dialog bind:this={dialog} class={cx('ss-palette', still && 'ss-dialog-still')} open={still ? true : undefined} aria-label={label || 'Find anything'} onclose={() => { if (open && dialog && !dialog.open) close() }} onclick={(e) => { if (e.target === dialog) close() }}><input class="ss-palette-input" role="combobox" aria-expanded="true" aria-controls={id} aria-label={label || 'Find anything'} aria-activedescendant={found.length ? id + now : undefined} placeholder={placeholder || 'Type to search'} autocomplete="off" value={text} oninput={(e) => { text = e.target.value; at = 0 }} onkeydown={keydown} /><div class="ss-palette-list" {id} role="listbox" aria-label="Results">{#each found as i, k}{#if i.group && (!k || found[k - 1].group !== i.group)}<div class="ss-palette-group" role="presentation">{i.group}</div>{/if}<div id={id + k} role="option" class="ss-menu-item" aria-selected={k === now} onclick={() => run(i)}>{#if i.icon}<Icon name={i.icon} />{/if}{i.label}{#if i.sub}<span class="sub">{i.sub}</span>{/if}</div>{/each}{#if !found.length}<div class="ss-empty"><p>Nothing matched.</p></div>{/if}</div></dialog>
