<script>
  import Slot from './Slot.svelte'
  let { rows } = $props()
</script>

<dl class="ss-kv">{#each rows.filter((r) => r[1] != null && r[1] !== '') as r (r[0])}<dt>{r[0]}</dt><dd><Slot x={r[1]} /></dd>{/each}</dl>
