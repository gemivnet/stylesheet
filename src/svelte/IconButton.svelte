<script>
  import Icon from './Icon.svelte'
  import { cx } from './util.js'
  let { label, icon, variant, size, class: klass, className, ...rest } = $props()
</script>

<button type="button" aria-label={label} title={label} {...rest} class={cx('ss-btn ss-btn-icon', variant && 'ss-btn-' + variant, size && 'ss-btn-' + size, className, klass)}><Icon name={icon} /></button>
