<script>
  import Slot from './Slot.svelte'
  let { rows } = $props()
</script>

<ul class="ss-rows">{#each rows as r, i (r.id != null ? r.id : i)}<li><span class="grow"><Slot x={r.label} />{#if r.sub}<span class="sub"><Slot x={r.sub} /></span>{/if}</span><Slot x={r.tag} />{#if r.value != null}<span class="fig"><Slot x={r.value} /></span>{/if}</li>{/each}</ul>
