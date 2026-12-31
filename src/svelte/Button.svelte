<script>
  import Icon from './Icon.svelte'
  import { cx } from './util.js'
  let { variant, size, icon, href, class: klass, className, children, ...rest } = $props()
  let v = $derived(variant || 'quiet')
</script>

<svelte:element this={href ? 'a' : 'button'} type={href ? undefined : 'button'} {...rest} {href} class={cx('ss-btn', v !== 'quiet' && 'ss-btn-' + v, size === 'sm' && 'ss-btn-sm', size === 'xs' && 'ss-btn-xs', className, klass)}>{#if icon}<Icon name={icon} />{/if}{@render children?.()}</svelte:element>
