<script>
  import { describe, tipOff, tipOn } from './util.js'
  let { text, children } = $props()
  const uid = $props.id()
  let el = $state()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  $effect(() => describe(el, id))
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span class="ss-tooltip" bind:this={el} onmouseenter={() => tipOn(el)} onmouseleave={() => tipOff(el)} onfocusin={() => tipOn(el)} onfocusout={() => tipOff(el)}>{@render children?.()}<span role="tooltip" {id}>{text}</span></span>
