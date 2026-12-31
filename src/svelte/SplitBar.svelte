<script>
  let { label, parts, total, format = String } = $props()
  const SPLIT = ['blue', 'orange', 'teal', 'violet', 'neutral'].map((c) => 'var(--data-' + c + ')')
  let shown = $derived(parts.filter((x) => x.value > 0))
  const color = (x) => x.color || SPLIT[parts.indexOf(x) % SPLIT.length]
</script>

<div class="ss-split"><div class="ss-split-bar" role="img" aria-label={(label ? label + ': ' : '') + shown.map((x) => x.label + ' ' + format(x.value)).join(', ')}>{#each shown as x (x.label)}<span style={'flex-grow:' + x.value + ';background:' + color(x)}></span>{/each}</div><div class="ss-legend" aria-hidden="true">{#each shown as x (x.label)}<span><i class="ss-swatch" style={'background:' + color(x)}></i>{x.label}<b>{format(x.value)}</b></span>{/each}{#if total}<span>{total}</span>{/if}</div></div>
