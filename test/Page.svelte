<!-- The page browser.mjs drives; Page.js is the same page in React. -->
<script>
  import * as S from '../src/svelte/index.js'
  const people = Array.from({ length: 80 }, (_, i) => ({ value: 'p' + i, label: 'Person ' + i }))
  let log = $state(''), person = $state('p3'), dlg = $state(false), pal = $state(false), mounted = $state(true), sheet = $state(false), nav = $state('')
  const say = (t) => (log += t + ',')
  const items = [{ label: 'one', onSelect: () => say('one') }, { label: 'one', disabled: true }, { label: 'two', onSelect: () => say('two') }]
  const links = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'].map((l, i) => ({ label: 'Section ' + l, href: '#' + i, current: !i }))
</script>

{#snippet rowMenu(r)}<S.Menu label={'Row ' + r.id} iconOnly icon="more" end {items} />{/snippet}

<S.NavBar name="Test app" nav={links} onSelect={(n) => (nav = n.label)}><S.Button id="barbtn">New</S.Button></S.NavBar>
<p id="log">{log}</p><p id="person">{person}</p><p id="nav">{nav}</p>
<S.Hero label="Figure" value="12"><div id="inhero"><S.Button>Quiet</S.Button><S.Button variant="primary">Primary</S.Button><S.Button variant="delete">Delete</S.Button><S.Segmented label="View" options={['a', 'b']} value="a" /><S.Chip on>Chip</S.Chip><S.Menu label="Hero menu" {items} /></div></S.Hero>
<div id="table" style="height:120px;overflow:auto"><S.DataTable columns={[{ key: 'id', label: 'Id' }, { key: 'menu', label: 'Menu', sort: false, render: rowMenu }]} rows={[{ id: 1 }, { id: 1 }, { id: 2 }]} /></div>
<div style="text-align:right"><S.Popover label="Edge"><p style="width:300px">Wide words</p><S.Combobox label="Inner" options={people} value="p1" /></S.Popover></div>
<S.Tooltip text="A long enough explanation to reach past the edge of a narrow screen"><button id="tipped">Tip</button></S.Tooltip>
<div id="confirmbox"><S.Confirm question="Delete it?" action="Yes" onConfirm={() => say('gone')}>Remove</S.Confirm></div>
<button id="opendlg" onclick={() => (dlg = true)}>dlg</button><button id="openpal" onclick={() => (pal = true)}>pal</button><button id="opensheet" onclick={() => (sheet = true)}>sheet</button>
{#if mounted}<S.Dialog title="Ask" bind:open={dlg} onClose={() => say('dlgclosed')} closeOutside><S.Menu label="In dialog" {items} /><S.Combobox label="Who" options={people} bind:value={person} /><button id="unmount" onclick={() => (mounted = false)}>unmount</button><button id="err" onclick={() => S.notify('Broken', { tone: 'bad' })}>err</button></S.Dialog>{/if}
<S.CommandPalette bind:open={pal} items={[{ label: 'Go to tip', onSelect: () => document.getElementById('tipped').focus() }]} />
<S.Sheet title="Side" bind:open={sheet}><S.Combobox label="Sheet who" options={people} /></S.Sheet>
<S.FileDrop accept=".pdf" onFiles={(f) => say(f.map((x) => x.name).join('+'))} multiple />
<div style="height:900px"></div>
<div style="text-align:right"><S.Menu label="Low" {items} /></div>
<S.BottomBar nav={links.slice(0, 3)} /><S.Notes />
