<!-- The Svelte twin of components/examples.js, one branch per component, then extra cases for branches the examples miss. -->
<script>
  import * as S from '../src/svelte/index.js'
  let { name } = $props()
  const noop = () => {}
  const contacts = [{ label: 'Confirmed', value: 210 }, { label: 'Waiting', value: 72 }, { label: 'Not sent', value: 30 }]
  const columns = [{ key: 'name', label: 'Source' }, { key: 'year', label: 'Year', number: true }, { key: 'uses', label: 'Used', number: true }]
  const sources = [{ id: 1, name: 'County ledger', year: 1910, uses: 14 }, { id: 2, name: 'Ship list', year: 1907, uses: 3 }, { id: 3, name: 'City directory', year: 1923, uses: 6 }, { id: 4, name: 'Letter', year: 1931, uses: 1 }, { id: 5, name: 'Parish book', year: 1884, uses: 9 }]
  const people = [{ value: 'a', label: 'Ada Kovács', sub: '1884' }, { value: 'b', label: 'Béla Nagy', sub: '1910' }, { value: 'c', label: 'Clara Wood', sub: '1931' }]
  const upper = (r) => r.name.toUpperCase()
</script>

{#if name === 'Icon'}<div class="ss-row" style="gap:14px">{#each S.iconNames as n}<S.Icon name={n} size={22} label={n} />{/each}</div>
{:else if name === 'Button'}<div class="ss-stack"><div class="ss-row"><S.Button variant="primary">Save changes</S.Button><S.Button>Export</S.Button><S.Button variant="ghost">Cancel</S.Button></div><div class="ss-row"><S.Button icon="plus">Add source</S.Button><S.Button variant="danger">Delete</S.Button></div><div class="ss-row"><S.Button size="sm">Edit</S.Button><S.Button disabled={true}>Saving…</S.Button></div></div>
{:else if name === 'IconButton'}<div class="ss-row"><S.IconButton icon="chevL" label="Previous day" /><strong>Tuesday</strong><S.IconButton icon="chevR" label="Next day" /><S.IconButton icon="gear" label="Settings" variant="ghost" /></div>
{:else if name === 'Confirm'}<div class="ss-stack"><div><S.Confirm question="Delete this trip?" action="Delete">Delete trip</S.Confirm></div><div><S.Confirm question="Delete this trip?" action="Delete" defaultAsking>Delete trip</S.Confirm></div></div>
{:else if name === 'Segmented'}<S.Segmented label="Period" options={['Week', 'Month', 'Year']} value="Month" />
{:else if name === 'Chip'}<div class="ss-row">{#each ['Certificates', 'Letters', 'Photos'] as n}<S.Chip on={n === 'Certificates'}>{n}</S.Chip>{/each}</div>
{:else if name === 'Field'}<div class="ss-stack"><S.Field label="Trip name" defaultValue="Lake weekend" hint="Shown at the top of the itinerary." /><S.Field label="Kind" options={['Reservation', 'Activity', 'Note']} /><S.Field label="Monthly budget" prefix="$" suffix="a month" inputmode="decimal" value="500" /><S.Field label="Start date" value="31 June" error="June has 30 days. Pick another date." /></div>
{:else if name === 'Checkbox'}<div class="ss-stack"><S.Checkbox checked>Email me when a backup fails</S.Checkbox><S.Checkbox>Include archived trips</S.Checkbox><S.Checkbox disabled>Sync photos (connect a phone first)</S.Checkbox></div>
{:else if name === 'AppShell'}<S.AppShell name="Example" minHeight={230} nav={[{ label: 'Overview', href: '#', icon: 'home', current: true }, { label: 'Sources', href: '#s', icon: 'search', count: 312 }, { label: 'Activity', href: '#a', icon: 'activity' }, { label: 'Settings', href: '#g', icon: 'gear' }]}><S.PageHeader title="Overview">{#snippet actions()}<S.Button variant="primary" icon="plus">Add source</S.Button>{/snippet}What changed since your last visit.</S.PageHeader><S.Panel title="Recent"><S.RowList rows={[{ label: 'County ledger, page 14', value: 'Today' }, { label: 'Letter from March', value: 'Monday' }]} /></S.Panel></S.AppShell>
{:else if name === 'PageHeader'}<S.PageHeader title="Sources">{#snippet actions()}<S.Button variant="primary" icon="plus">Add source</S.Button>{/snippet}Every document the records came from.</S.PageHeader>
{:else if name === 'Panel'}<div class="ss-stack"><S.Panel title="Connections" count={4}>{#snippet actions()}<S.Button size="sm">Test all</S.Button>{/snippet}<div>Calendar, tasks, weather and mail are connected.</div></S.Panel><S.Panel title="Advanced" folds><div>Rarely needed settings.</div></S.Panel></div>
{:else if name === 'Tabs'}<S.Tabs tabs={[{ label: 'Life', count: null, href: '#Life', current: true }, { label: 'Facts', count: 18, href: '#Facts' }, { label: 'Sources', count: 7, href: '#Sources' }]} onSelect={noop} />
{:else if name === 'DataTable'}<S.Panel><S.DataTable caption="Sources" pageSize={4} defaultSort={{ key: 'year', desc: true }} {columns} rows={sources} /></S.Panel>
{:else if name === 'RowList'}<S.Panel title="Today"><S.RowList rows={[{ label: 'Oatmeal', sub: '240 g', value: '310' }, { label: 'Lunch out', sub: 'Estimated', tag: check, value: '820' }, { label: 'Walk', sub: '32 minutes', value: '−140' }]} /></S.Panel>
{:else if name === 'KeyValue'}<S.Panel title="Details"><S.KeyValue rows={[['Recorded', '4 May 1910'], ['Kind', 'Certificate'], ['File', file], ['Notes', '']]} /></S.Panel>
{:else if name === 'Stat'}<div class="ss-stack"><S.Stat label="Left this month" value="$216" hero>of $500, with nine days to go</S.Stat><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px"><S.Stat label="Contacts" value="312">14 this week</S.Stat><S.Stat label="Confirmed" value="88%" /></div></div>
{:else if name === 'Meter'}<div class="ss-stack"><div><div class="ss-label">Groceries, $310 of $500</div><S.Meter label="Groceries" value={310} max={500} mark={350} text="$310 of $500" /></div><div><div class="ss-label">Eating out, $62 over $150</div><S.Meter label="Eating out" value={212} max={150} text="$62 over $150" /></div></div>
{:else if name === 'Choice'}<div class="ss-stack"><S.Choice hotkey="1">house</S.Choice><S.Choice state="picked">kitchen</S.Choice><S.Choice state="right" disabled>garden</S.Choice><S.Choice state="wrong" disabled>street</S.Choice></div>
{:else if name === 'Key'}<div class="ss-row"><S.Button variant="primary">Continue <S.Key>Enter</S.Key></S.Button><S.Button>Skip <S.Key>Esc</S.Key></S.Button></div>
{:else if name === 'ActionBar'}<S.ActionBar><S.Button variant="primary">Continue</S.Button><S.Button variant="ghost">Not now</S.Button></S.ActionBar>
{:else if name === 'SplitBar'}<S.Panel title="Contacts"><S.SplitBar label="Contacts" total="of 312" parts={contacts} /></S.Panel>
{:else if name === 'Ring'}<S.Ring label="Words known" value={62} text="62%">known</S.Ring>
{:else if name === 'BarChart'}<S.Panel title="Spending by month"><S.BarChart label="Spending by month, January to June" labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} limit={500} limitLabel="Budget" format={(n) => '$' + n} series={[{ label: 'Everyday', values: [320, 290, 410, 360, 300, 340] }, { label: 'Eating out', values: [90, 120, 160, 80, 110, 95] }]} /></S.Panel>
{:else if name === 'LineChart'}<S.Panel title="Temperature"><S.LineChart label="Temperature over a day" labels={['0h', '4h', '8h', '12h', '16h', '20h', '24h']} format={(n) => n + '°'} series={[{ label: 'Outside', values: [41, 38, 44, 57, 61, 52, 46] }, { label: 'Inside', values: [66, 65, 68, 70, 71, 70, 68] }]} /></S.Panel>
{:else if name === 'Tag'}<div class="ss-row"><S.Tag tone="good">Agreed</S.Tag><S.Tag tone="info" icon="activity">Running</S.Tag><S.Tag tone="warn">Waiting</S.Tag><S.Tag tone="bad">Conflict</S.Tag><S.Tag>Draft</S.Tag></div>
{:else if name === 'Banner'}<div class="ss-stack"><S.Banner tone="bad">{#snippet action()}<S.Button size="sm">Try again</S.Button>{/snippet}Could not load the log: the server did not answer.</S.Banner><S.Banner tone="warn">Last backup was 3 days ago.</S.Banner><S.Banner tone="info">A sync is running.</S.Banner><S.Banner tone="good">All 14 checks passed.</S.Banner></div>
{:else if name === 'Note'}<div class="ss-stack" style="justify-items:start"><S.Note tone="good">Saved.</S.Note><S.Note onUndo={noop}>Contact deleted.</S.Note><S.Note tone="bad">Upload failed: file too large.</S.Note></div>
{:else if name === 'Dialog'}<S.Dialog still title="Delete the antenna?">{#snippet actions()}<S.Button>Cancel</S.Button><S.Button variant="delete">Delete</S.Button>{/snippet}<p>Its 42 contacts stay in the log.</p></S.Dialog>
{:else if name === 'EmptyState'}<S.Panel><S.EmptyState icon="search">{#snippet action()}<S.Button>Clear the filter</S.Button>{/snippet}Nothing matched that filter.</S.EmptyState></S.Panel>
{:else if name === 'Switch'}<div class="ss-stack"><S.Switch checked>Email me when a backup fails</S.Switch><S.Switch>Show archived trips</S.Switch><S.Switch disabled>Sync photos (connect a phone first)</S.Switch></div>
{:else if name === 'Progress'}<div class="ss-stack"><div><div class="ss-label">Importing, 120 of 300</div><S.Progress label="Importing" value={120} max={300} /></div><div><div class="ss-label">34 confirmed, 61 worked, of 100</div><S.Progress label="Confirmed" value={34} behind={61} /></div></div>
{:else if name === 'Dot'}<div class="ss-row" style="gap:16px">{#each [['good', 'Connected'], ['warn', 'Slow'], ['bad', 'Not answering'], [null, 'Off']] as d}<span class="ss-row" style="gap:6px"><S.Dot tone={d[0]} />{d[1]}</span>{/each}</div>
{:else if name === 'Well'}<S.Panel title="Import"><S.Well>3 rows had no date and were left out.</S.Well></S.Panel>
{:else if name === 'Sheet'}<S.Sheet still title="Lake weekend"><S.RowList rows={[{ label: 'Arrive', value: 'Friday' }, { label: 'Leave', value: 'Sunday' }]} /></S.Sheet>
{:else if name === 'Hero'}<S.Hero label="Left this month" value="$216" note="of $500, nine days to go">{#snippet tag()}<S.Tag>On track</S.Tag>{/snippet}<S.LineChart label="Spent so far" height={140} labels={['1', '5', '9', '13', '17', '21']} series={[{ label: 'Spent', values: [10, 60, 90, 160, 210, 284] }]} /></S.Hero>
{:else if name === 'NavBar'}<S.NavBar name="Household" home="#" nav={[{ label: 'Today', href: '#', current: true }, { label: 'Plan', href: '#p' }, { label: 'Tasks', href: '#t', count: 6 }]}><S.Button variant="primary">Add</S.Button></S.NavBar>
{:else if name === 'BottomBar'}<S.BottomBar nav={[{ label: 'Today', href: '#', icon: 'home', current: true }, { label: 'Food', href: '#f', icon: 'food' }, { label: 'Weight', href: '#w', icon: 'weight' }, { label: 'More', href: '#m', icon: 'more' }]} />
{:else if name === 'Popover'}<S.Popover label="Columns" icon="gear"><div class="ss-stack"><S.Checkbox checked>Started</S.Checkbox><S.Checkbox>Area</S.Checkbox></div></S.Popover>
{:else if name === 'Menu'}<S.Menu label="More" items={[{ label: 'Rename', icon: 'edit' }, { label: 'Copy link', icon: 'copy' }, { label: 'Delete', icon: 'trash', tone: 'bad' }]} />
{:else if name === 'Combobox'}<S.Combobox label="Person" value="b" options={people} />
{:else if name === 'CommandPalette'}<S.CommandPalette still open items={[{ group: 'Pages', label: 'Today', icon: 'home' }, { group: 'Pages', label: 'Settings', icon: 'gear' }, { group: 'Actions', label: 'Add a purchase', icon: 'plus', sub: 'A' }]} />
{:else if name === 'FileDrop'}<S.FileDrop hint="PDF or JPEG, up to 20 MB" />
{:else if name === 'Steps'}<S.Steps label="Import" steps={['Choose', 'Check', 'Import']} current={1} />
{:else if name === 'Toolbar'}<S.Toolbar label="Filters">{#snippet end()}<S.Button>Export</S.Button>{/snippet}<input class="ss-input" placeholder="Find" aria-label="Find" /><S.Chip on>Letters</S.Chip></S.Toolbar>
{:else if name === 'Breadcrumbs'}<S.Breadcrumbs items={[{ label: 'Sources', href: '#' }, { label: 'Letters', href: '#l' }, { label: 'March 1931' }]} />
{:else if name === 'Skeleton'}<div class="ss-stack"><S.Skeleton width="40%" height={20} /><S.Skeleton /><S.Skeleton width="80%" /></div>
{:else if name === 'Tooltip'}<div style="padding-top:34px"><S.Tooltip text="Copied from the log"><S.Button>Source</S.Button></S.Tooltip></div>
{:else if name === 'Notes'}<S.Button onclick={() => S.notify('Contact deleted.', { onUndo: noop })}>Delete a contact</S.Button>

{:else if name === 'links and classes'}<S.Button href="/x" variant="primary" size="xs" class="mine">Go</S.Button><S.IconButton icon="plus" label="Add" size="sm" variant="primary" disabled /><S.ActionBar class="a">x</S.ActionBar><S.Well className="b">y</S.Well>
{:else if name === 'field kinds'}<S.Field label="Notes" multiline compact value="two words" placeholder="p" /><S.Field label="Kind" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="b" /><S.Field label="N" type="number" prefix={check} /><S.Checkbox value="v" name="n">c</S.Checkbox>
{:else if name === 'table cells'}<S.DataTable columns={[{ key: 'name', label: 'Source', sort: false, render: cell }, { key: 'year', label: 'Year', render: upper }, { key: 'none', label: 'None' }]} rows={sources.slice(0, 2)} /><S.DataTable {columns} rows={[]} empty="No sources." /><S.DataTable {columns} rows={[]} />
{:else if name === 'closed and empty'}<S.Dialog title="t">body</S.Dialog><S.Sheet title="s" onClose={noop}>body</S.Sheet><S.CommandPalette items={[]} label="Jump" placeholder="Where?" /><S.Note>plain</S.Note><S.Dot tone="bad" label="Down" /><S.Icon name="home" />
{:else if name === 'other branches'}<S.Menu label="Row actions" iconOnly icon="more" size="sm" end items={[{ label: 'Open', sub: 'O', disabled: true }]} /><S.Popover label="P" variant="ghost" size="sm" end>hidden</S.Popover><S.Panel title="Open" folds defaultOpen>in</S.Panel><S.Combobox label="Who" options={['a']} hint="Pick" placeholder="Type" disabled /><S.FileDrop accept=".pdf" multiple disabled>Drop the scan</S.FileDrop><S.LineChart label="gaps" labels={['a', 'b', 'c']} fit series={[{ label: 'x', values: [5, null, 9], color: 'pink' }]} /><S.Meter label="m" value={0} max={10} /><S.SplitBar parts={[{ label: 'a', value: 1, color: 'red' }, { label: 'z', value: 0 }]} format={(n) => n + ' h'} />
{/if}

{#snippet check()}<S.Tag tone="warn">Check</S.Tag>{/snippet}
{#snippet file()}<span class="ss-mono">scans/ledger-014.png</span>{/snippet}
{#snippet cell(row)}<a href="#r">{row.name}</a>{/snippet}
