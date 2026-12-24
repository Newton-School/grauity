import type { AccordionProps } from '../elements/Accordion/types';
import type { ActionRequestProps } from '../elements/ActionRequest/types';
import type { ActivityCalendarProps } from '../elements/ActivityCalendar/types';
import type { AlertProps } from '../elements/Alert/types';
import type { AnimatedNumberProps } from '../elements/AnimatedNumber/types';
import type { AsyncStateProps } from '../elements/AsyncState/types';
import type { AvatarGroupProps, AvatarProps } from '../elements/Avatar/types';
import type { BottomSheetProps } from '../elements/BottomSheet/types';
import type { BreadcrumbProps } from '../elements/Breadcrumb/types';
import type { ButtonProps, IconButtonProps } from '../elements/Button/types';
import type { CardProps } from '../elements/Card/types';
import type {
    ChatMessageProps,
    ChatSourcesProps,
    ChatSuggestionsProps,
    ChatThinkingProps,
    ChatThreadProps,
} from '../elements/Chat/types';
import type { ChipProps } from '../elements/Chip/types';
import type { ChoiceCardGroupProps } from '../elements/ChoiceCardGroup/types';
import type { CoachmarkProps } from '../elements/Coachmark/types';
import type { CodeBlockProps } from '../elements/CodeBlock/types';
import type { CommandPaletteProps } from '../elements/CommandPalette/types';
import type { CopyButtonProps } from '../elements/CopyButton/types';
import type { DividerProps } from '../elements/Divider/types';
import type { DrawerProps } from '../elements/Drawer/types';
import type { EmptyStateProps } from '../elements/EmptyState/types';
import type { FilterBarProps } from '../elements/FilterBar/types';
import type { FloatingPanelProps } from '../elements/FloatingPanel/types';
import type { CheckboxProps } from '../elements/Form/Checkbox/types';
import type { DropdownProps } from '../elements/Form/Dropdown/types';
import type { RadioButtonProps } from '../elements/Form/RadioButton/types';
import type { TextAreaProps } from '../elements/Form/TextArea/types';
import type { TextFieldProps } from '../elements/Form/TextField/types';
import type { HoldButtonProps } from '../elements/HoldButton/types';
import type { HoverCardProps } from '../elements/HoverCard/types';
import type { IconSwapProps } from '../elements/IconSwap/types';
import type { IconTileProps } from '../elements/IconTile/types';
import type { KbdProps } from '../elements/Kbd/types';
import type {
    ContainerProps,
    GridProps,
    InlineProps,
    StackProps,
} from '../elements/Layout/types';
import type { LeaderboardProps } from '../elements/Leaderboard/types';
import type { MenuProps } from '../elements/Menu/types';
import type { ModalProps } from '../elements/Modal/types';
import type { MorphIconProps } from '../elements/MorphIcon/types';
import type { NumberFieldProps } from '../elements/NumberField/types';
import type { PageHeaderProps } from '../elements/PageHeader/types';
import type { PaginationProps } from '../elements/Pagination/types';
import type { PasswordFieldProps } from '../elements/PasswordField/types';
import type { PillProps } from '../elements/Pill/types';
import type { ProgressBarProps } from '../elements/ProgressBar/types';
import type { PromptInputProps } from '../elements/PromptInput/types';
import type { ReadMoreProps } from '../elements/ReadMore/types';
import type { ResponsiveModalProps } from '../elements/ResponsiveModal/types';
import type { RevealListProps } from '../elements/RevealList/types';
import type { SearchFieldProps } from '../elements/SearchField/types';
import type { SegmentedControlProps } from '../elements/SegmentedControl/types';
import type { SidebarNavProps } from '../elements/SidebarNav/types';
import type { SkeletonProps } from '../elements/Skeleton/types';
import type { SortableListProps } from '../elements/SortableList/types';
import type { SpinnerProps } from '../elements/Spinner/types';
import type { SplitterProps } from '../elements/Splitter/types';
import type { StatGroupProps } from '../elements/StatTile/StatGroup';
import type { StatTileProps } from '../elements/StatTile/types';
import type { StatusListProps } from '../elements/StatusList/types';
import type { StepperProps } from '../elements/Stepper/types';
import type { SwitchProps } from '../elements/Switch/types';
import type { TableProps } from '../elements/Table/types';
import type { TabsProps } from '../elements/Tabs/types';
import type { TagProps } from '../elements/Tag/types';
import type { TagInputProps } from '../elements/TagInput/types';
import type { TextDiffProps } from '../elements/TextDiff/types';
import type { TimelineProps } from '../elements/Timeline/types';
import type { TooltipProps } from '../elements/Tooltip/types';
import type { TreeViewProps } from '../elements/TreeView/types';
import type {
    AudioPlayerProps,
    VoiceOrbProps,
    VoiceRecorderProps,
    WaveformProps,
} from '../elements/Voice/types';

export interface ComponentDefaults {
    NSActionRequest?: Partial<ActionRequestProps>;
    NSAnimatedNumber?: Partial<AnimatedNumberProps>;
    NSAudioPlayer?: Partial<AudioPlayerProps>;
    NSHoldButton?: Partial<HoldButtonProps>;
    NSHoverCard?: Partial<HoverCardProps>;
    NSIconSwap?: Partial<IconSwapProps>;
    NSMorphIcon?: Partial<MorphIconProps>;
    NSVoiceOrb?: Partial<VoiceOrbProps>;
    NSVoiceRecorder?: Partial<VoiceRecorderProps>;
    NSWaveform?: Partial<WaveformProps>;
    NSTextDiff?: Partial<TextDiffProps>;
    NSAccordion?: Partial<AccordionProps>;
    NSActivityCalendar?: Partial<ActivityCalendarProps>;
    NSAlert?: Partial<AlertProps>;
    NSAsyncState?: Partial<AsyncStateProps>;
    NSAvatar?: Partial<AvatarProps>;
    NSAvatarGroup?: Partial<AvatarGroupProps>;
    NSBottomSheet?: Partial<BottomSheetProps>;
    NSBreadcrumb?: Partial<BreadcrumbProps>;
    NSButton?: Partial<ButtonProps>;
    NSCard?: Partial<CardProps>;
    NSChatMessage?: Partial<ChatMessageProps>;
    NSChatSources?: Partial<ChatSourcesProps>;
    NSChatSuggestions?: Partial<ChatSuggestionsProps>;
    NSChatThinking?: Partial<ChatThinkingProps>;
    NSChatThread?: Partial<ChatThreadProps>;
    NSCheckbox?: Partial<CheckboxProps>;
    NSChip?: Partial<ChipProps>;
    NSChoiceCardGroup?: Partial<ChoiceCardGroupProps>;
    NSCoachmark?: Partial<CoachmarkProps>;
    NSCodeBlock?: Partial<CodeBlockProps>;
    NSCommandPalette?: Partial<CommandPaletteProps>;
    NSContainer?: Partial<ContainerProps>;
    NSCopyButton?: Partial<CopyButtonProps>;
    NSDivider?: Partial<DividerProps>;
    NSDrawer?: Partial<DrawerProps>;
    NSDropdown?: Partial<DropdownProps>;
    NSEmptyState?: Partial<EmptyStateProps>;
    NSFilterBar?: Partial<FilterBarProps>;
    NSFloatingPanel?: Partial<FloatingPanelProps>;
    NSGrid?: Partial<GridProps>;
    NSIconButton?: Partial<IconButtonProps>;
    NSIconTile?: Partial<IconTileProps>;
    NSInline?: Partial<InlineProps>;
    NSKbd?: Partial<KbdProps>;
    NSLeaderboard?: Partial<LeaderboardProps>;
    NSMenu?: Partial<MenuProps>;
    NSModal?: Partial<ModalProps>;
    NSNumberField?: Partial<NumberFieldProps>;
    NSPageHeader?: Partial<PageHeaderProps>;
    NSPagination?: Partial<PaginationProps>;
    NSPasswordField?: Partial<PasswordFieldProps>;
    NSPill?: Partial<PillProps>;
    NSProgressBar?: Partial<ProgressBarProps>;
    NSPromptInput?: Partial<PromptInputProps>;
    NSRadioButton?: Partial<RadioButtonProps>;
    NSReadMore?: Partial<ReadMoreProps>;
    NSResponsiveModal?: Partial<ResponsiveModalProps>;
    NSRevealList?: Partial<RevealListProps>;
    NSSearchField?: Partial<SearchFieldProps>;
    NSSegmentedControl?: Partial<SegmentedControlProps>;
    NSSidebarNav?: Partial<SidebarNavProps>;
    NSSkeleton?: Partial<SkeletonProps>;
    NSSortableList?: Partial<SortableListProps<any>>;
    NSSpinner?: Partial<SpinnerProps>;
    NSSplitter?: Partial<SplitterProps>;
    NSStack?: Partial<StackProps>;
    NSStatGroup?: Partial<StatGroupProps>;
    NSStatTile?: Partial<StatTileProps>;
    NSStatusList?: Partial<StatusListProps>;
    NSStepper?: Partial<StepperProps>;
    NSSwitch?: Partial<SwitchProps>;
    NSTable?: Partial<TableProps>;
    NSTabs?: Partial<TabsProps>;
    NSTag?: Partial<TagProps>;
    NSTagInput?: Partial<TagInputProps>;
    NSTextArea?: Partial<TextAreaProps>;
    NSTextField?: Partial<TextFieldProps>;
    NSTimeline?: Partial<TimelineProps>;
    NSTooltip?: Partial<TooltipProps>;
    NSTreeView?: Partial<TreeViewProps>;
}
