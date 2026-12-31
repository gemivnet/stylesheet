<!-- Internal: BarChart and LineChart. The geometry is ../chart.mjs, shared with React. -->
<script>
  import { chartShape } from '../chart.mjs'
  let { bars, ...p } = $props()
  let box = $state()
  let width = $state(560)
  $effect(() => {
    const set = () => { width = box.clientWidth || 560 }
    set()
    const observer = new ResizeObserver(set)
    observer.observe(box)
    return () => observer.disconnect()
  })
  let c = $derived(chartShape(p, width, bars))
  let over = $state(null)
  let hover = $derived(over != null && over < c.n ? over : null)
  const move = (e) => { over = c.at(e.clientX - e.currentTarget.getBoundingClientRect().left) }
  function key(e) {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d || !c.n) return
    e.preventDefault()
    over = Math.max(0, Math.min(c.n - 1, (over == null ? (d > 0 ? -1 : c.n) : over) + d))
  }
  const fill = (s) => 'var(--data-' + s.color + ')'
  const cell = (v) => (v == null ? '' : c.f(v))
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div class="ss-chart" bind:this={box}><svg height={c.H} role="img" aria-label={p.label} tabindex="0" onmousemove={move} onmouseleave={() => (over = null)} onkeydown={key} onblur={() => (over = null)}>{#each c.ticks as t}<g><line x1={c.left} x2={c.W - c.right} y1={t.y} y2={t.y} class={t.v === 0 ? 'axis' : 'gridline'}></line><text x={c.left - 8} y={t.y + 4} text-anchor="end">{t.text}</text></g>{/each}{#if bars && hover != null}<rect x={c.left + hover * c.band} y={c.top} width={c.band} height={c.H - c.top - c.bottom} fill="var(--sunken)"></rect>{/if}{#each c.marks as m}{#if bars}<path fill={fill(m)} d={m.d}></path>{:else}<g>{#if m.area}<path class="area" d={m.area} fill={fill(m)}></path>{/if}<path class="line" d={m.d} fill="none" stroke={fill(m)} stroke-width="2.5" stroke-linejoin="round"></path>{#each m.dots as o}<circle cx={o.x} cy={o.y} r="3.5" fill={fill(m)}></circle>{/each}</g>{/if}{/each}{#if !bars && hover != null}{#each c.series as s}{#if s.values[hover] != null}<circle cx={c.X(hover)} cy={c.Y(s.values[hover])} r="4" fill={fill(s)} stroke="var(--surface)" stroke-width="2"></circle>{/if}{/each}{/if}{#if c.limit}<g><path class="limit" d={'M' + c.left + ',' + c.limit.y + 'H' + (c.W - c.right)}></path><text x={c.left + 4} y={c.limit.y - 6}>{c.limit.text}</text></g>{/if}{#if c.value}<text class="val" x={c.value.x} y={c.value.y} text-anchor={c.value.anchor}>{c.value.text}</text>{/if}{#each c.names as l}{#if l.show}<text x={l.x} y={c.H - 5} text-anchor={l.anchor}>{l.text}</text>{/if}{/each}</svg>{#if hover != null}<div class="ss-tip" style={'left:' + Math.max(0, Math.min(c.W - 150, c.X(hover) + 10)) + 'px'}><strong>{p.labels[hover]}</strong>{#each c.series as s}{#if s.values[hover] != null}<div><i class="ss-swatch" style={'background:' + fill(s)}></i>{s.label + ' ' + c.f(s.values[hover])}</div>{/if}{/each}</div>{/if}{#if c.series.length > 1}<div class="ss-legend">{#each c.series as s}<span><i class="ss-swatch" style={'background:' + fill(s)}></i>{s.label}</span>{/each}</div>{/if}<div class="ss-sr"><table><caption>{p.label}</caption><thead><tr><td></td>{#each c.series as s}<th scope="col">{s.label}</th>{/each}</tr></thead><tbody>{#each p.labels as l, i}<tr><th scope="row">{l}</th>{#each c.series as s}<td>{cell(s.values[i])}</td>{/each}</tr>{/each}</tbody></table></div></div>
