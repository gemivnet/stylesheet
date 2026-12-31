// One example per component. build.mjs wraps each body in a function and shows it in all three styles.
// Icon
return h('div', { className: 'ss-row', style: { gap: 14 } }, S.iconNames.map(function (n) { return h(S.Icon, { key: n, name: n, size: 22, label: n }) }))
// end
// Button
return h('div', { className: 'ss-stack' },
  h('div', { className: 'ss-row' }, h(S.Button, { variant: 'primary' }, 'Save changes'), h(S.Button, null, 'Export'), h(S.Button, { variant: 'ghost' }, 'Cancel')),
  h('div', { className: 'ss-row' }, h(S.Button, { icon: 'plus' }, 'Add source'), h(S.Button, { variant: 'danger' }, 'Delete')),
  h('div', { className: 'ss-row' }, h(S.Button, { size: 'sm' }, 'Edit'), h(S.Button, { disabled: true }, 'Saving…')))
// end
// IconButton
return h('div', { className: 'ss-row' }, h(S.IconButton, { icon: 'chevL', label: 'Previous day' }), h('strong', null, 'Tuesday'), h(S.IconButton, { icon: 'chevR', label: 'Next day' }), h(S.IconButton, { icon: 'gear', label: 'Settings', variant: 'ghost' }))
// end
// Confirm
return h('div', { className: 'ss-stack' }, h('div', null, h(S.Confirm, { question: 'Delete this trip?', action: 'Delete' }, 'Delete trip')), h('div', null, h(S.Confirm, { question: 'Delete this trip?', action: 'Delete', defaultAsking: true }, 'Delete trip')))
// end
// Segmented
var s = useState('Month')
return h(S.Segmented, { label: 'Period', options: ['Week', 'Month', 'Year'], value: s[0], onChange: s[1] })
// end
// Chip
var s = useState({ Certificates: true })
return h('div', { className: 'ss-row' }, ['Certificates', 'Letters', 'Photos'].map(function (n) { return h(S.Chip, { key: n, on: s[0][n], onChange: function (v) { var o = Object.assign({}, s[0]); o[n] = v; s[1](o) } }, n) }))
// end
// Field
return h('div', { className: 'ss-stack' },
  h(S.Field, { label: 'Trip name', defaultValue: 'Lake weekend', hint: 'Shown at the top of the itinerary.' }),
  h(S.Field, { label: 'Kind', options: ['Reservation', 'Activity', 'Note'] }),
  h(S.Field, { label: 'Monthly budget', prefix: '$', suffix: 'a month', inputMode: 'decimal', defaultValue: '500' }),
  h(S.Field, { label: 'Start date', defaultValue: '31 June', error: 'June has 30 days. Pick another date.' }))
// end
// Checkbox
return h('div', { className: 'ss-stack' }, h(S.Checkbox, { defaultChecked: true }, 'Email me when a backup fails'), h(S.Checkbox, null, 'Include archived trips'), h(S.Checkbox, { disabled: true }, 'Sync photos (connect a phone first)'))
// end
// AppShell
return h(S.AppShell, { name: 'Example', minHeight: 230, nav: [{ label: 'Overview', href: '#', icon: 'home', current: true }, { label: 'Sources', href: '#s', icon: 'search', count: 312 }, { label: 'Activity', href: '#a', icon: 'activity' }, { label: 'Settings', href: '#g', icon: 'gear' }] },
  h(S.PageHeader, { title: 'Overview', actions: h(S.Button, { variant: 'primary', icon: 'plus' }, 'Add source') }, 'What changed since your last visit.'),
  h(S.Panel, { title: 'Recent' }, h(S.RowList, { rows: [{ label: 'County ledger, page 14', value: 'Today' }, { label: 'Letter from March', value: 'Monday' }] })))
// end
// PageHeader
return h(S.PageHeader, { title: 'Sources', actions: h(S.Button, { variant: 'primary', icon: 'plus' }, 'Add source') }, 'Every document the records came from.')
// end
// Panel
return h('div', { className: 'ss-stack' },
  h(S.Panel, { title: 'Connections', count: 4, actions: h(S.Button, { size: 'sm' }, 'Test all') }, h('div', null, 'Calendar, tasks, weather and mail are connected.')),
  h(S.Panel, { title: 'Advanced', folds: true }, h('div', null, 'Rarely needed settings.')))
// end
// Tabs
var s = useState('Life')
return h(S.Tabs, { tabs: [['Life', null], ['Facts', 18], ['Sources', 7]].map(function (t) { return { label: t[0], count: t[1], href: '#' + t[0], current: s[0] === t[0] } }), onSelect: function (t) { s[1](t.label) } })
// end
// DataTable
return h(S.Panel, null, h(S.DataTable, { caption: 'Sources', pageSize: 4, defaultSort: { key: 'year', desc: true }, columns: [{ key: 'name', label: 'Source' }, { key: 'year', label: 'Year', number: true }, { key: 'uses', label: 'Used', number: true }],
  rows: [{ id: 1, name: 'County ledger', year: 1910, uses: 14 }, { id: 2, name: 'Ship list', year: 1907, uses: 3 }, { id: 3, name: 'City directory', year: 1923, uses: 6 }, { id: 4, name: 'Letter', year: 1931, uses: 1 }, { id: 5, name: 'Parish book', year: 1884, uses: 9 }] }))
// end
// RowList
return h(S.Panel, { title: 'Today' }, h(S.RowList, { rows: [{ label: 'Oatmeal', sub: '240 g', value: '310' }, { label: 'Lunch out', sub: 'Estimated', tag: h(S.Tag, { tone: 'warn' }, 'Check'), value: '820' }, { label: 'Walk', sub: '32 minutes', value: '−140' }] }))
// end
// KeyValue
return h(S.Panel, { title: 'Details' }, h(S.KeyValue, { rows: [['Recorded', '4 May 1910'], ['Kind', 'Certificate'], ['File', h('span', { className: 'ss-mono' }, 'scans/ledger-014.png')], ['Notes', '']] }))
// end
// Stat
return h('div', { className: 'ss-stack' }, h(S.Stat, { label: 'Left this month', value: '$216', hero: true }, 'of $500, with nine days to go'), h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 } }, h(S.Stat, { label: 'Contacts', value: '312' }, '14 this week'), h(S.Stat, { label: 'Confirmed', value: '88%' })))
// end
// Meter
return h('div', { className: 'ss-stack' }, h('div', null, h('div', { className: 'ss-label' }, 'Groceries, $310 of $500'), h(S.Meter, { label: 'Groceries', value: 310, max: 500, mark: 350, text: '$310 of $500' })), h('div', null, h('div', { className: 'ss-label' }, 'Eating out, $62 over $150'), h(S.Meter, { label: 'Eating out', value: 212, max: 150, text: '$62 over $150' })))
// end
// Choice
return h('div', { className: 'ss-stack' }, h(S.Choice, { hotkey: '1' }, 'house'), h(S.Choice, { state: 'picked' }, 'kitchen'), h(S.Choice, { state: 'right', disabled: true }, 'garden'), h(S.Choice, { state: 'wrong', disabled: true }, 'street'))
// end
// Key
return h('div', { className: 'ss-row' }, h(S.Button, { variant: 'primary' }, 'Continue ', h(S.Key, null, 'Enter')), h(S.Button, null, 'Skip ', h(S.Key, null, 'Esc')))
// end
// ActionBar
return h(S.ActionBar, null, h(S.Button, { variant: 'primary' }, 'Continue'), h(S.Button, { variant: 'ghost' }, 'Not now'))
// end
// SplitBar
return h(S.Panel, { title: 'Contacts' }, h(S.SplitBar, { label: 'Contacts', total: 'of 312', parts: [{ label: 'Confirmed', value: 210 }, { label: 'Waiting', value: 72 }, { label: 'Not sent', value: 30 }] }))
// end
// Ring
return h(S.Ring, { label: 'Words known', value: 62, text: '62%' }, 'known')
// end
// BarChart
return h(S.Panel, { title: 'Spending by month' }, h(S.BarChart, { label: 'Spending by month, January to June', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], limit: 500, limitLabel: 'Budget', format: function (n) { return '$' + n }, series: [{ label: 'Everyday', values: [320, 290, 410, 360, 300, 340] }, { label: 'Eating out', values: [90, 120, 160, 80, 110, 95] }] }))
// end
// LineChart
return h(S.Panel, { title: 'Temperature' }, h(S.LineChart, { label: 'Temperature over a day', labels: ['0h', '4h', '8h', '12h', '16h', '20h', '24h'], format: function (n) { return n + '°' }, series: [{ label: 'Outside', values: [41, 38, 44, 57, 61, 52, 46] }, { label: 'Inside', values: [66, 65, 68, 70, 71, 70, 68] }] }))
// end
// Tag
return h('div', { className: 'ss-row' }, h(S.Tag, { tone: 'good' }, 'Agreed'), h(S.Tag, { tone: 'info', icon: 'activity' }, 'Running'), h(S.Tag, { tone: 'warn' }, 'Waiting'), h(S.Tag, { tone: 'bad' }, 'Conflict'), h(S.Tag, null, 'Draft'))
// end
// Banner
return h('div', { className: 'ss-stack' }, h(S.Banner, { tone: 'bad', action: h(S.Button, { size: 'sm' }, 'Try again') }, 'Could not load the log: the server did not answer.'), h(S.Banner, { tone: 'warn' }, 'Last backup was 3 days ago.'), h(S.Banner, { tone: 'info' }, 'A sync is running.'), h(S.Banner, { tone: 'good' }, 'All 14 checks passed.'))
// end
// Note
return h('div', { className: 'ss-stack', style: { justifyItems: 'start' } }, h(S.Note, { tone: 'good' }, 'Saved.'), h(S.Note, { onUndo: function () {} }, 'Contact deleted.'), h(S.Note, { tone: 'bad' }, 'Upload failed: file too large.'))
// end
// Dialog
return h(S.Dialog, { still: true, title: 'Delete the antenna?', actions: h(React.Fragment, null, h(S.Button, null, 'Cancel'), h(S.Button, { variant: 'delete' }, 'Delete')) }, h('p', null, 'Its 42 contacts stay in the log.'))
// end
// EmptyState
return h(S.Panel, null, h(S.EmptyState, { icon: 'search', action: h(S.Button, null, 'Clear the filter') }, 'Nothing matched that filter.'))
// end
// Switch
return h('div', { className: 'ss-stack' }, h(S.Switch, { defaultChecked: true }, 'Email me when a backup fails'), h(S.Switch, null, 'Show archived trips'), h(S.Switch, { disabled: true }, 'Sync photos (connect a phone first)'))
// end
// Progress
return h('div', { className: 'ss-stack' }, h('div', null, h('div', { className: 'ss-label' }, 'Importing, 120 of 300'), h(S.Progress, { label: 'Importing', value: 120, max: 300 })), h('div', null, h('div', { className: 'ss-label' }, '34 confirmed, 61 worked, of 100'), h(S.Progress, { label: 'Confirmed', value: 34, behind: 61 })))
// end
// Dot
return h('div', { className: 'ss-row', style: { gap: 16 } }, [['good', 'Connected'], ['warn', 'Slow'], ['bad', 'Not answering'], [null, 'Off']].map(function (d) { return h('span', { key: d[1], className: 'ss-row', style: { gap: 6 } }, h(S.Dot, { tone: d[0] }), d[1]) }))
// end
// Well
return h(S.Panel, { title: 'Import' }, h(S.Well, null, '3 rows had no date and were left out.'))
// end
// Sheet
return h(S.Sheet, { still: true, title: 'Lake weekend' }, h(S.RowList, { rows: [{ label: 'Arrive', value: 'Friday' }, { label: 'Leave', value: 'Sunday' }] }))
// end
// Hero
return h(S.Hero, { label: 'Left this month', value: '$216', note: 'of $500, nine days to go', tag: h(S.Tag, null, 'On track') }, h(S.LineChart, { label: 'Spent so far', height: 140, labels: ['1', '5', '9', '13', '17', '21'], series: [{ label: 'Spent', values: [10, 60, 90, 160, 210, 284] }] }))
// end
// NavBar
return h(S.NavBar, { name: 'Household', home: '#', nav: [{ label: 'Today', href: '#', current: true }, { label: 'Plan', href: '#p' }, { label: 'Tasks', href: '#t', count: 6 }] }, h(S.Button, { variant: 'primary' }, 'Add'))
// end
// BottomBar
return h(S.BottomBar, { nav: [{ label: 'Today', href: '#', icon: 'home', current: true }, { label: 'Food', href: '#f', icon: 'food' }, { label: 'Weight', href: '#w', icon: 'weight' }, { label: 'More', href: '#m', icon: 'more' }] })
// end
// Popover
return h(S.Popover, { label: 'Columns', icon: 'gear' }, h('div', { className: 'ss-stack' }, h(S.Checkbox, { defaultChecked: true }, 'Started'), h(S.Checkbox, null, 'Area')))
// end
// Menu
return h(S.Menu, { label: 'More', items: [{ label: 'Rename', icon: 'edit' }, { label: 'Copy link', icon: 'copy' }, { label: 'Delete', icon: 'trash', tone: 'bad' }] })
// end
// Combobox
var s = useState('b')
return h(S.Combobox, { label: 'Person', value: s[0], onChange: s[1], options: [{ value: 'a', label: 'Ada Kovács', sub: '1884' }, { value: 'b', label: 'Béla Nagy', sub: '1910' }, { value: 'c', label: 'Clara Wood', sub: '1931' }] })
// end
// CommandPalette
return h(S.CommandPalette, { still: true, open: true, items: [{ group: 'Pages', label: 'Today', icon: 'home' }, { group: 'Pages', label: 'Settings', icon: 'gear' }, { group: 'Actions', label: 'Add a purchase', icon: 'plus', sub: 'A' }] })
// end
// FileDrop
return h(S.FileDrop, { hint: 'PDF or JPEG, up to 20 MB' })
// end
// Steps
return h(S.Steps, { label: 'Import', steps: ['Choose', 'Check', 'Import'], current: 1 })
// end
// Toolbar
return h(S.Toolbar, { label: 'Filters', end: h(S.Button, null, 'Export') }, h('input', { className: 'ss-input', placeholder: 'Find', 'aria-label': 'Find' }), h(S.Chip, { on: true }, 'Letters'))
// end
// Breadcrumbs
return h(S.Breadcrumbs, { items: [{ label: 'Sources', href: '#' }, { label: 'Letters', href: '#l' }, { label: 'March 1931' }] })
// end
// Skeleton
return h('div', { className: 'ss-stack' }, h(S.Skeleton, { width: '40%', height: 20 }), h(S.Skeleton, null), h(S.Skeleton, { width: '80%' }))
// end
// Tooltip
return h('div', { style: { paddingTop: 34 } }, h(S.Tooltip, { text: 'Copied from the log' }, h(S.Button, null, 'Source')))
// end
// Notes
return h(S.Button, { onClick: function () { S.notify('Contact deleted.', { onUndo: function () {} }) } }, 'Delete a contact')
// end
