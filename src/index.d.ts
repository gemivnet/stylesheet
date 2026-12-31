import type * as React from 'react'
type Node = React.ReactNode
export type Tone = 'good' | 'info' | 'warn' | 'bad'
export type IconName = 'home' | 'food' | 'weight' | 'activity' | 'more' | 'plus' | 'check' | 'chevL' | 'chevR' | 'chevD' | 'search' | 'camera' | 'flame' | 'link' | 'star' | 'bell' | 'edit' | 'trend' | 'walk' | 'gear' | 'info' | 'drop' | 'close' | 'chevU' | 'menu' | 'external' | 'warning' | 'copy' | 'trash' | 'mic' | 'download' | 'upload' | 'refresh' | 'book' | 'speaker' | 'heart'
export type Option = string | { value: string; label: string }
export type DataColor = 'blue' | 'orange' | 'violet' | 'teal' | 'green' | 'slate' | 'pink' | 'neutral'

export interface IconProps { name: IconName; size?: number; label?: string }
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> { variant?: 'quiet' | 'primary' | 'ghost' | 'danger' | 'delete'; size?: 'sm' | 'xs'; icon?: IconName; href?: string; target?: string; rel?: string; download?: string | boolean }
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: IconName; label: string; variant?: ButtonProps['variant']; size?: ButtonProps['size'] }
export interface ConfirmProps { question: string; action: string; onConfirm?: () => void; size?: ButtonProps['size']; defaultAsking?: boolean; disabled?: boolean; icon?: IconName; /** what a screen reader says when the button shows only an icon */ label?: string; children?: Node }
export interface SegmentedProps { label: string; options: Option[]; value: string; onChange?: (value: string) => void }
export interface ChipProps { on?: boolean; onChange?: (on: boolean) => void; children: Node }
export interface FieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix'> { label: string; hint?: string; error?: string; prefix?: Node; suffix?: Node; options?: Option[]; multiline?: boolean; rows?: number; compact?: boolean }
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { children: Node }
export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> { children: Node }
export interface SheetProps { open?: boolean; onClose: () => void; title: string; modal?: boolean; still?: boolean; children?: Node }
export interface WellProps { className?: string; children?: Node }
export interface DotProps { tone?: Tone; label?: string }
export interface ProgressProps { label: string; value: number; max?: number; behind?: number; text?: string }
export interface AppShellProps { name: string; logo?: Node; home?: string; nav: { label: string; href: string; icon?: IconName; count?: number; current?: boolean }[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; minHeight?: number; children: Node }
export interface PageHeaderProps { title: string; actions?: Node; children?: Node }
export interface PanelProps { title?: string; count?: number | string; actions?: Node; folds?: boolean; defaultOpen?: boolean; children?: Node }
export interface Tab { label: string; href: string; count?: number; current?: boolean }
export interface TabsProps { label?: string; tabs: Tab[]; onSelect?: (tab: Tab) => void }
export interface DataTableProps<Row = any> { caption?: string; columns: { key: string; label: string; number?: boolean; sort?: false; render?: (row: Row) => Node }[]; rows: Row[]; defaultSort?: { key: string; desc?: boolean }; pageSize?: number; empty?: string }
export interface RowListProps { rows: { id?: string | number; label: Node; sub?: Node; tag?: Node; value?: Node }[] }
export interface KeyValueProps { rows: [string, Node][] }
export interface StatProps { label: string; value: Node; hero?: boolean; children?: Node }
export interface MeterProps { label: string; value: number; max: number; mark?: number; text?: string }
export interface ChartProps { label: string; labels: string[]; series: { label: string; values: (number | null)[]; color?: DataColor }[]; limit?: number; limitLabel?: string; format?: (n: number) => string; height?: number }
export type BarChartProps = ChartProps
export interface LineChartProps extends ChartProps { fit?: boolean }
export interface TagProps { tone?: Tone; icon?: IconName; children: Node }
export interface BannerProps { tone?: Tone; action?: Node; children: Node }
export interface NoteProps { tone?: Tone; onUndo?: () => void; children: Node }
export interface DialogProps { open?: boolean; onClose?: () => void; title: string; actions?: Node; still?: boolean; /** a press on the backdrop closes it */ closeOutside?: boolean; children?: Node }
export interface EmptyStateProps { icon?: IconName; action?: Node; children: Node }
export interface ChoiceProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { state?: 'picked' | 'right' | 'wrong'; hotkey?: string }
export interface KeyProps { children: Node }
export interface ActionBarProps { className?: string; children: Node }
export interface SplitBarProps { label?: string; parts: { label: string; value: number; color?: string }[]; total?: string; format?: (n: number) => string }
export interface RingProps { label: string; value: number; max?: number; text: string; children?: Node }

export declare function Icon(props: IconProps): React.ReactElement
export declare function Button(props: ButtonProps): React.ReactElement
export declare function IconButton(props: IconButtonProps): React.ReactElement
export declare function Confirm(props: ConfirmProps): React.ReactElement
export declare function Segmented(props: SegmentedProps): React.ReactElement
export declare function Chip(props: ChipProps): React.ReactElement
export declare function Field(props: FieldProps): React.ReactElement
export declare function Checkbox(props: CheckboxProps): React.ReactElement
export declare function AppShell(props: AppShellProps): React.ReactElement
export declare function PageHeader(props: PageHeaderProps): React.ReactElement
export declare function Panel(props: PanelProps): React.ReactElement
export declare function Tabs(props: TabsProps): React.ReactElement
export declare function DataTable(props: DataTableProps): React.ReactElement
export declare function RowList(props: RowListProps): React.ReactElement
export declare function KeyValue(props: KeyValueProps): React.ReactElement
export declare function Stat(props: StatProps): React.ReactElement
export declare function Meter(props: MeterProps): React.ReactElement
export declare function Choice(props: ChoiceProps): React.ReactElement
export declare function Key(props: KeyProps): React.ReactElement
export declare function ActionBar(props: ActionBarProps): React.ReactElement
export declare function SplitBar(props: SplitBarProps): React.ReactElement
export declare function Ring(props: RingProps): React.ReactElement
export declare function BarChart(props: BarChartProps): React.ReactElement
export declare function LineChart(props: LineChartProps): React.ReactElement
export declare function Tag(props: TagProps): React.ReactElement
export declare function Banner(props: BannerProps): React.ReactElement
export declare function Note(props: NoteProps): React.ReactElement
export declare function Dialog(props: DialogProps): React.ReactElement
export declare function EmptyState(props: EmptyStateProps): React.ReactElement
export declare function Switch(props: SwitchProps): React.ReactElement
export declare function Sheet(props: SheetProps): React.ReactElement
export declare function Well(props: WellProps): React.ReactElement
export declare function Dot(props: DotProps): React.ReactElement
export declare function Progress(props: ProgressProps): React.ReactElement

export interface NavLink { label: string; href: string; icon?: IconName; count?: number; current?: boolean }
export interface HeroProps { label: string; value: Node; note?: Node; tag?: Node; children?: Node }
export interface NavBarProps { name: string; logo?: Node; home?: string; nav: NavLink[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; children?: Node }
export interface BottomBarProps { nav: NavLink[]; /** a plain press calls this and does not follow the link */ onSelect?: (link: NavLink) => void; }
export interface PopoverProps { label: string; icon?: IconName; variant?: ButtonProps['variant']; size?: ButtonProps['size']; end?: boolean; children?: Node }
export interface MenuItem { label: string; icon?: IconName; sub?: string; tone?: 'bad'; disabled?: boolean; onSelect?: () => void }
export interface MenuProps { label: string; icon?: IconName; iconOnly?: boolean; variant?: ButtonProps['variant']; size?: ButtonProps['size']; end?: boolean; items: MenuItem[] }
export interface ComboboxProps { label: string; options: (string | { value: string; label: string; sub?: string })[]; value?: string; onChange?: (value: string) => void; placeholder?: string; hint?: string; max?: number; disabled?: boolean }
export interface PaletteItem { label: string; group?: string; icon?: IconName; sub?: string; onSelect?: () => void }
export interface CommandPaletteProps { open?: boolean; onClose?: () => void; items: PaletteItem[]; label?: string; placeholder?: string; max?: number; still?: boolean }
export interface FileDropProps { onFiles?: (files: File[]) => void; accept?: string; multiple?: boolean; disabled?: boolean; hint?: string; children?: Node }
export interface StepsProps { label: string; steps: string[]; current: number }
export interface ToolbarProps { label?: string; end?: Node; children?: Node }
export interface BreadcrumbsProps { items: { label: string; href?: string }[] }
export interface SkeletonProps { width?: number | string; height?: number | string }
export interface TooltipProps { text: string; children: Node }
export declare function Hero(props: HeroProps): React.ReactElement
export declare function NavBar(props: NavBarProps): React.ReactElement
export declare function BottomBar(props: BottomBarProps): React.ReactElement
export declare function Popover(props: PopoverProps): React.ReactElement
export declare function Menu(props: MenuProps): React.ReactElement
export declare function Combobox(props: ComboboxProps): React.ReactElement
export declare function CommandPalette(props: CommandPaletteProps): React.ReactElement
export declare function FileDrop(props: FileDropProps): React.ReactElement
export declare function Steps(props: StepsProps): React.ReactElement
export declare function Toolbar(props: ToolbarProps): React.ReactElement
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement
export declare function Skeleton(props: SkeletonProps): React.ReactElement
export declare function Tooltip(props: TooltipProps): React.ReactElement
export declare function Notes(): React.ReactElement
export declare const iconNames: IconName[]
export declare function notify(text: string, options?: { tone?: Tone; onUndo?: () => void; ms?: number }): number
export declare function dismiss(id: number): void
