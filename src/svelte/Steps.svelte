<script>
  let { label, steps, current } = $props()
</script>

<ol class="ss-steps" aria-label={label}>{#each steps as s, i (s)}<li data-done={i < current ? '' : undefined} aria-current={i === current ? 'step' : undefined}>{s}{#if i < current}<span class="ss-sr">, done</span>{/if}</li>{/each}</ol>
