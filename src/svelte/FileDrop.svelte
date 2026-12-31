<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  import { accepts } from './util.js'
  let { onFiles, accept, multiple, disabled, hint, children } = $props()
  let over = $state(false)
  function take(list) {
    const files = Array.from(list || []).filter((f) => accepts(f, accept))
    if (files.length) onFiles?.(multiple ? files : files.slice(0, 1))
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<label class="ss-drop" data-over={over ? '' : undefined} ondragover={(e) => { e.preventDefault(); if (!disabled) over = true }} ondragleave={() => (over = false)} ondrop={(e) => { e.preventDefault(); over = false; if (!disabled) take(e.dataTransfer.files) }}><Icon name="upload" size={24} /><span>{#if children}<Slot x={children} />{:else}Drop a file here, or choose one{/if}</span>{#if hint}<span class="ss-hint">{hint}</span>{/if}<input type="file" class="ss-sr" {accept} {multiple} {disabled} onchange={(e) => { take(e.target.files); e.target.value = '' }} /></label>
