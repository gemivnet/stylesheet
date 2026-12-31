<script>
  import { matching, opt, wrap } from './util.js'
  let { label, options, value = $bindable(), onChange, placeholder, hint, max, disabled } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let text = $state(null) // what is typed while the list is open
  let at = $state(0)
  let items = $derived(options.map(opt))
  let chosen = $derived(items.find((i) => i.value === value))
  let open = $derived(text != null)
  let found = $derived(open ? matching(items, text).slice(0, max || 50) : [])
  let now = $derived(Math.min(at, Math.max(0, found.length - 1)))
  const pick = (i) => { text = null; value = i.value; onChange?.(i.value) }
  const show = () => { text = ''; at = 0 }
  function keydown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) show()
      else at = wrap(now, e.key === 'ArrowDown' ? 1 : -1, found.length)
    } else if (e.key === 'Enter' && open) {
      e.preventDefault()
      if (found[now]) pick(found[now])
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      e.stopPropagation()
      text = null
    }
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_interactive_supports_focus -->
<div class="ss-field"><label class="ss-label" for={id}>{label}</label><div class="ss-combo"><input {id} class="ss-input" role="combobox" autocomplete="off" aria-expanded={open} aria-controls={id + 'l'} aria-autocomplete="list" aria-activedescendant={open && found.length ? id + now : undefined} {placeholder} {disabled} value={open ? text : chosen ? chosen.label : ''} onfocus={(e) => e.target.select()} onclick={() => { if (!open) show() }} onblur={() => (text = null)} oninput={(e) => { text = e.target.value; at = 0 }} onkeydown={keydown} /><div class="ss-pop-box ss-menu" id={id + 'l'} role="listbox" aria-label={label} hidden={!open}>{#each found as i, k (i.value)}<div id={id + k} role="option" class="ss-menu-item" aria-selected={k === now} onpointerdown={(e) => e.preventDefault()} onclick={() => pick(i)}>{i.label}{#if i.sub}<span class="sub">{i.sub}</span>{/if}</div>{/each}{#if open && !found.length}<div class="ss-palette-group">Nothing matched.</div>{/if}</div></div>{#if hint}<p class="ss-hint">{hint}</p>{/if}</div>
