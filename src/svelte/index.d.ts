// Types for the Svelte half. Prop shapes follow ../index.d.ts, written out so that no React types are needed.
import type { Component, Snippet } from 'svelte'
import type { HTMLButtonAttributes, HTMLInputAttributes } from 'svelte/elements'

/** What is a React node in the React half. */
type Node = Snippet | string | number | null | undefined
export type Tone = 'good' | 'info' | 'warn' | 'bad'
export type IconName = 'home' | 'food' | 'weight' | 'activity' | 'more' | 'plus' | 'check' | 'chevL' | 'chevR' | 'chevD' | 'search' | 'camera' | 'flame' | 'link' | 'star' | 'bell' | 'edit' | 'trend' | 'walk' | 'gear' | 'info' | 'drop' | 'close' | 'chevU' | 'menu' | 'external' | 'warning' | 'copy' | 'trash' | 'mic' | 'download' | 'upload' | 'refresh' | 'book' | 'speaker' | 'heart'
export type Option = string | { value: string; label: string }
export type DataColor = 'blue' | 'orange' | 'violet' | 'teal' | 'green' | 'slate' | 'pink' | 'neutral'
type Variant = 'quiet' | 'primary' | 'ghost' | 'danger' | 'delete'
type Size = 'sm' | 'xs'
export interface NavLink { label: string; href: string; icon?: IconName; count?: number; current?: boolean }
export interface Tab { label: string; href: string; count?: number; current?: boolean }
export interface MenuItem { label: string; icon?: IconName; sub?: string; tone?: 'bad'; disabled?: boolean; onSelect?: () => void }
export interface PaletteItem { label: string; group?: string; icon?: IconName; sub?: string; onSelect?: () => void }
/** `render` is a snippet that takes the row, or a function that returns a string. */
export interface Column<Row = any> { key: string; label: string; number?: boolean; sort?: false; render?: Snippet<[Row]> | ((row: Row) => string | number) }

export interface IconProps { name: IconName; size?: number; label?: string }
export interface ButtonProps extends Omit<HTMLButtonAttributes, 'size'> { variant?: Variant; size?: Size; icon?: IconName; href?: string; target?: string; rel?: string; download?: string | boolean; className?: string }
export interface IconButtonProps extends Omit<HTMLButtonAttributes, 'size'> { icon: IconName; label: string; variant?: Variant; size?: Size; className?: string }
export interface ConfirmProps { question: string; action: string; onConfirm?: () => void; size?: Size; defaultAsking?: boolean; disabled?: boolean; icon?: IconName; /** what a screen reader says when the button shows only an icon */ label?: string; children?: Snippet }
export interface SegmentedProps { label: string; options: Option[]; value?: string; onChange?: (value: string) => void }
export interface ChipProps { on?: boolean; onChange?: (on: boolean) => void; children?: Snippet }
export interface FieldProps extends Omit<HTMLInputAttributes, 'prefix' | 'value'> { label: string; value?: any; defaultValue?: any; hint?: string; error?: string; prefix?: Node; suffix?: Node; options?: Option[]; multiline?: boolean; compact?: boolean; rows?: number; className?: string }
export interface CheckboxProps extends HTMLInputAttributes { checked?: boolean; defaultChecked?: boolean; children?: Snippet }
export type SwitchProps = CheckboxProps
export interface AppShellProps { name: string; logo?: Node; home?: string; nav: NavLink[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; minHeight?: number; children?: Snippet }
export interface PageHeaderProps { title: string; actions?: Node; children?: Snippet }
export interface PanelProps { title?: string; count?: number | string; actions?: Node; folds?: boolean; defaultOpen?: boolean; children?: Snippet }
export interface TabsProps { label?: string; tabs: Tab[]; onSelect?: (tab: Tab) => void }
export interface DataTableProps<Row = any> { caption?: string; columns: Column<Row>[]; rows: Row[]; defaultSort?: { key: string; desc?: boolean }; pageSize?: number; empty?: string }
export interface RowListProps { rows: { id?: string | number; label: Node; sub?: Node; tag?: Node; value?: Node }[] }
export interface KeyValueProps { rows: [string, Node][] }
export interface StatProps { label: string; value: Node; hero?: boolean; children?: Snippet }
export interface MeterProps { label: string; value: number; max: number; mark?: number; text?: string }
export interface ChoiceProps extends HTMLButtonAttributes { state?: 'picked' | 'right' | 'wrong'; hotkey?: string; className?: string }
export interface KeyProps { children?: Snippet }
export interface ActionBarProps { class?: string; className?: string; children?: Snippet }
export interface SplitBarProps { label?: string; parts: { label: string; value: number; color?: string }[]; total?: string; format?: (n: number) => string }
export interface RingProps { label: string; value: number; max?: number; text: string; children?: Snippet }
export interface ChartProps { label: string; labels: string[]; series: { label: string; values: (number | null)[]; color?: DataColor }[]; limit?: number; limitLabel?: string; format?: (n: number) => string; height?: number }
export type BarChartProps = ChartProps
export interface LineChartProps extends ChartProps { fit?: boolean }
export interface TagProps { tone?: Tone; icon?: IconName; children?: Snippet }
export interface BannerProps { tone?: Tone; action?: Node; children?: Snippet }
export interface NoteProps { tone?: Tone; onUndo?: () => void; children?: Snippet }
export interface DialogProps { open?: boolean; onClose?: () => void; title: string; actions?: Node; still?: boolean; /** a press on the backdrop closes it */ closeOutside?: boolean; children?: Snippet }
export interface EmptyStateProps { icon?: IconName; action?: Node; children?: Snippet }
/** With `onClose`, Close and Escape only ask; without it (plain `bind:open`) they set `open` to false. */
export interface SheetProps { open?: boolean; onClose?: () => void; title: string; modal?: boolean; still?: boolean; children?: Snippet }
export interface WellProps { class?: string; className?: string; children?: Snippet }
export interface DotProps { tone?: Tone; label?: string }
export interface ProgressProps { label: string; value: number; max?: number; behind?: number; text?: string }
export interface HeroProps { label: string; value: Node; note?: Node; tag?: Node; children?: Snippet }
export interface NavBarProps { name: string; logo?: Node; home?: string; nav: NavLink[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; children?: Snippet }
export interface BottomBarProps { nav: NavLink[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; }
export interface PopoverProps { label: string; icon?: IconName; variant?: Variant; size?: Size; end?: boolean; children?: Snippet }
export interface MenuProps { label: string; icon?: IconName; iconOnly?: boolean; variant?: Variant; size?: Size; end?: boolean; items: MenuItem[] }
export interface ComboboxProps { label: string; options: (string | { value: string; label: string; sub?: string })[]; value?: string; onChange?: (value: string) => void; placeholder?: string; hint?: string; max?: number; disabled?: boolean }
/** `onClose` as on Sheet. */
export interface CommandPaletteProps { open?: boolean; onClose?: () => void; items: PaletteItem[]; label?: string; placeholder?: string; max?: number; still?: boolean }
export interface FileDropProps { onFiles?: (files: File[]) => void; accept?: string; multiple?: boolean; disabled?: boolean; hint?: string; children?: Node }
export interface StepsProps { label: string; steps: string[]; current: number }
export interface ToolbarProps { label?: string; end?: Node; children?: Snippet }
export interface BreadcrumbsProps { items: { label: string; href?: string }[] }
export interface SkeletonProps { width?: number | string; height?: number | string }
export interface TooltipProps { text: string; children?: Snippet }

export declare const Icon: Component<IconProps>
export declare const Button: Component<ButtonProps>
export declare const IconButton: Component<IconButtonProps>
export declare const Confirm: Component<ConfirmProps>
export declare const Segmented: Component<SegmentedProps, {}, 'value'>
export declare const Choice: Component<ChoiceProps>
export declare const Key: Component<KeyProps>
export declare const Chip: Component<ChipProps, {}, 'on'>
export declare const Field: Component<FieldProps, {}, 'value'>
export declare const Checkbox: Component<CheckboxProps, {}, 'checked'>
export declare const AppShell: Component<AppShellProps>
export declare const PageHeader: Component<PageHeaderProps>
export declare const ActionBar: Component<ActionBarProps>
export declare const Panel: Component<PanelProps>
export declare const Tabs: Component<TabsProps>
export declare const DataTable: Component<DataTableProps>
export declare const RowList: Component<RowListProps>
export declare const KeyValue: Component<KeyValueProps>
export declare const Stat: Component<StatProps>
export declare const Meter: Component<MeterProps>
export declare const SplitBar: Component<SplitBarProps>
export declare const Ring: Component<RingProps>
export declare const BarChart: Component<BarChartProps>
export declare const LineChart: Component<LineChartProps>
export declare const Tag: Component<TagProps>
export declare const Banner: Component<BannerProps>
export declare const Note: Component<NoteProps>
export declare const Dialog: Component<DialogProps, {}, 'open'>
export declare const EmptyState: Component<EmptyStateProps>
export declare const Switch: Component<SwitchProps, {}, 'checked'>
export declare const Progress: Component<ProgressProps>
export declare const Dot: Component<DotProps>
export declare const Well: Component<WellProps>
export declare const Sheet: Component<SheetProps, {}, 'open'>
export declare const Hero: Component<HeroProps>
export declare const NavBar: Component<NavBarProps>
export declare const BottomBar: Component<BottomBarProps>
export declare const Popover: Component<PopoverProps>
export declare const Menu: Component<MenuProps>
export declare const Combobox: Component<ComboboxProps, {}, 'value'>
export declare const CommandPalette: Component<CommandPaletteProps, {}, 'open'>
export declare const FileDrop: Component<FileDropProps>
export declare const Steps: Component<StepsProps>
export declare const Toolbar: Component<ToolbarProps>
export declare const Breadcrumbs: Component<BreadcrumbsProps>
export declare const Skeleton: Component<SkeletonProps>
export declare const Tooltip: Component<TooltipProps>
export declare const Notes: Component<Record<string, never>>
export declare function notify(text: string, options?: { tone?: Tone; onUndo?: () => void; ms?: number }): number
export declare function dismiss(id: number): void
export declare const iconNames: IconName[]
