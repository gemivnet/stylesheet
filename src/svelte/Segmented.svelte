<script>
  import { opt } from './util.js'
  let { label, options, value = $bindable(), onChange } = $props()
</script>

<div class="ss-seg" role="group" aria-label={label}>{#each options.map(opt) as o (o.value)}<button type="button" aria-pressed={o.value === value} onclick={() => { value = o.value; onChange?.(o.value) }}>{o.label}</button>{/each}</div>
