import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type CommandPaletteSlot } from './config';

export type CommandPaletteEvent =
    | React.MouseEvent<HTMLElement>
    | React.KeyboardEvent<HTMLElement>;

export interface CommandPaletteItem {
    id: string;
    label: string;
    description?: string;
    icon?: IconValue;
    iconColor?: ComponentColor;
    keywords?: string[];
    shortcut?: string[];
    badge?: React.ReactNode;
    isDisabled?: boolean;
    closeOnSelect?: boolean;
    onSelect?: (item: CommandPaletteItem, event: CommandPaletteEvent) => void;
    items?: CommandPaletteItem[];
    placeholder?: string;
}

export interface CommandPaletteGroup {
    id: string;
    label?: React.ReactNode;
    items: CommandPaletteItem[];
}

export type CommandPaletteCloseReason =
    | 'escape'
    | 'overlay'
    | 'close-button'
    | 'hotkey'
    | 'select';

export type CommandPaletteFilter = (
    item: CommandPaletteItem,
    search: string
) => boolean | number;

export type CommandPaletteIconVariant = 'tile' | 'plain';

export interface CommandPaletteItemState {
    isActive: boolean;
    search: string;
    label: React.ReactNode;
}

export interface CommandPaletteContext {
    activeItem: CommandPaletteItem | null;
    page: CommandPaletteItem | null;
    search: string;
}

export interface CommandPaletteLabels {
    commands: string;
    back: string;
    close: string;
    loading: string;
    nested: string;
    navigateHint: string;
    selectHint: string;
    backHint: string;
    emptyTitle: (search: string) => string;
    emptyDescription: string;
    resultCount: (count: number) => string;
}

export interface CommandPaletteProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'>,
        SlotProps<CommandPaletteSlot> {
    isOpen: boolean;
    onClose: (reason: CommandPaletteCloseReason) => void;
    groups: CommandPaletteGroup[];
    onItemSelect?: (
        item: CommandPaletteItem,
        event: CommandPaletteEvent
    ) => void;
    search?: string;
    defaultSearch?: string;
    onSearchChange?: (search: string) => void;
    filter?: CommandPaletteFilter | false;
    shouldSearchNestedItems?: boolean;
    closeOnSelect?: boolean;
    shouldLoop?: boolean;
    loading?: boolean;
    hotkey?: string[];
    onOpenRequest?: () => void;
    placeholder?: string;
    ariaLabel?: string;
    labels?: Partial<CommandPaletteLabels>;
    emptyState?:
        | React.ReactNode
        | ((context: CommandPaletteContext) => React.ReactNode);
    footer?:
        | React.ReactNode
        | ((context: CommandPaletteContext) => React.ReactNode);
    renderItem?: (
        item: CommandPaletteItem,
        state: CommandPaletteItemState
    ) => React.ReactNode;
    searchIcon?: IconValue;
    backIcon?: IconValue;
    closeIcon?: IconValue;
    nestedIcon?: IconValue;
    iconVariant?: CommandPaletteIconVariant;
    width?: string;
    maxListHeight?: string;
}

export interface TextMatch {
    score: number;
    indexes: number[];
}

export interface CommandPaletteEntry {
    key: string;
    groupId: string;
    item: CommandPaletteItem;
    parents: CommandPaletteItem[];
    labelIndexes: number[];
    descriptionIndexes: number[];
    score: number;
}

export interface CommandPaletteSection {
    id: string;
    label?: React.ReactNode;
    entries: CommandPaletteEntry[];
}
