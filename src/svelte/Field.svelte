<script>
  import Icon from './Icon.svelte'
  import Slot from './Slot.svelte'
  import { cx, opt } from './util.js'
  let { label, hint, error, prefix, suffix, options, multiline, compact, defaultValue, value = $bindable(), class: klass, className, ...rest } = $props()
  const uid = $props.id()
  const id = uid + '_' // so 's1' + row 1 cannot collide with component 's11'
  let attrs = $derived({
    ...rest,
    id,
    class: cx('ss-input', compact && 'ss-input-sm', className, klass),
    ...(error ? { 'aria-invalid': true } : {}),
    ...(error || hint ? { 'aria-describedby': id + 'd' } : {}),
  })
  /* not a $bindable fallback: that throws when a parent binds a variable that is still undefined */
  // svelte-ignore state_referenced_locally
  if (value === undefined && defaultValue !== undefined) value = defaultValue
  /* so a form reset goes back to defaultValue. Later, because hydration clears the input's own default in a microtask */
  const remember = (el) => {
    const start = defaultValue
    if (start == null) return
    queueMicrotask(() => {
      if (el.options) for (const o of el.options) o.defaultSelected = o.value === String(start)
      else el.defaultValue = start
    })
  }
</script>

{#snippet control()}{#if options}<select {...attrs} bind:value>{#each options.map(opt) as o}<option value={o.value}>{o.label}</option>{/each}</select>{:else if multiline}<textarea {...attrs} bind:value {@attach remember}></textarea>{:else}<input {...attrs} bind:value {@attach remember} />{/if}{/snippet}

<div class="ss-field"><label class="ss-label" for={id}>{label}</label>{#if prefix || suffix}<span class="ss-unit"><Slot x={prefix} />{@render control()}<Slot x={suffix} /></span>{:else}{@render control()}{/if}{#if error}<p class="ss-error" id={id + 'd'} role="alert"><Icon name="info" size={15} /><span>{error}</span></p>{:else if hint}<p class="ss-hint" id={id + 'd'}>{hint}</p>{/if}</div>
