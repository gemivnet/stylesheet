<script>
  let { defaultChecked, checked = $bindable(), children, ...rest } = $props()
  /* not a $bindable fallback: that throws when a parent binds a variable that is still undefined */
  // svelte-ignore state_referenced_locally
  if (checked === undefined && defaultChecked !== undefined) checked = defaultChecked
  /* so a form reset goes back to defaultChecked. Later, because hydration clears the input's own default in a microtask */
  const remember = (el) => {
    const start = defaultChecked
    if (start != null) queueMicrotask(() => (el.defaultChecked = start))
  }
</script>

<label class="ss-switch"><input type="checkbox" role="switch" {...rest} bind:checked {@attach remember} /><span>{@render children?.()}</span></label>
