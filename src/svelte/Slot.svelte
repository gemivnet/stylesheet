<!-- Internal: a prop that is a React node there is a snippet or a string here. -->
<script>
  let { x } = $props()
</script>

{#if typeof x === 'function'}{@render x()}{:else if typeof x !== 'boolean'}{x}{/if}
