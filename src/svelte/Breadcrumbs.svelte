<script>
  let { items } = $props()
</script>

<nav aria-label="Breadcrumbs"><ol class="ss-crumbs">{#each items as i (i.label)}<li>{#if i.href}<a href={i.href}>{i.label}</a>{:else}<span aria-current="page">{i.label}</span>{/if}</li>{/each}</ol></nav>
