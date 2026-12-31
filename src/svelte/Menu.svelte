<script>
  import Icon from './Icon.svelte'
  import { closeBox, cx, floatBox } from './util.js'
  let { label, icon, iconOnly, variant, size, end, items } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let open = $state(false)
  let box = $state()
  let button = $state()
  let list = $state()
  const ENABLED = '[role="menuitem"]:not(:disabled)'
  $effect(() => {
    if (!open) return
    const drop = floatBox(box.lastElementChild, button, end), quiet = closeBox(box, button, () => (open = false))
    return () => { drop(); quiet() }
  })
  $effect(() => {
    if (open) list?.querySelector(ENABLED)?.focus()
  })
  /* Moves focus between the enabled items. */
  function keydown(e) {
    if (e.key === 'Tab') { open = false; return }
    const step = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key]
    if (!step) return
    const all = [...list.querySelectorAll(ENABLED)], at = all.indexOf(document.activeElement)
    e.preventDefault()
    if (all.length) all[step === 'first' ? 0 : step === 'last' ? all.length - 1 : (at + step + all.length) % all.length].focus()
  }
  function pick(m) {
    open = false
    button?.focus()
    m.onSelect?.()
  }
</script>

<!-- svelte-ignore a11y_interactive_supports_focus -->
<span class={cx('ss-pop', end && 'ss-pop-end')} bind:this={box}><button bind:this={button} type="button" class={cx('ss-btn', iconOnly && 'ss-btn-icon', variant && 'ss-btn-' + variant, size && 'ss-btn-' + size)} aria-haspopup="menu" aria-expanded={open} aria-controls={id} aria-label={iconOnly ? label : undefined} onclick={() => (open = !open)}>{#if icon}<Icon name={icon} />{/if}{#if !iconOnly}{label}{/if}</button><div class="ss-pop-box ss-menu" {id} role="menu" aria-label={label} hidden={!open} bind:this={list} onkeydown={keydown}>{#each items as m}<button type="button" role="menuitem" tabindex="-1" class="ss-menu-item" data-tone={m.tone} disabled={m.disabled} onclick={() => pick(m)}>{#if m.icon}<Icon name={m.icon} />{/if}{m.label}{#if m.sub}<span class="sub">{m.sub}</span>{/if}</button>{/each}</div></span>
