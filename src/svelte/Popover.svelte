<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  import { closeBox, cx, floatBox } from './util.js'
  let { label, icon, variant, size, end, children } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let open = $state(false)
  let box = $state()
  let button = $state()
  $effect(() => {
    if (!open) return
    const drop = floatBox(box.lastElementChild, button, end), quiet = closeBox(box, button, () => (open = false))
    return () => { drop(); quiet() }
  })
</script>

<span class={cx('ss-pop', end && 'ss-pop-end')} bind:this={box}><button bind:this={button} type="button" class={cx('ss-btn', variant && 'ss-btn-' + variant, size && 'ss-btn-' + size)} aria-expanded={open} aria-controls={id} onclick={() => (open = !open)}>{#if icon}<Icon name={icon} />{/if}<Slot x={label} /></button><div class="ss-pop-box" {id} hidden={!open}>{#if open}{@render children?.()}{/if}</div></span>
