import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type TreeViewSlot } from './config';

export type TreeViewSelectionMode = 'none' | 'single' | 'multiple';

export type TreeViewSize = 'small' | 'medium';

export type TreeViewEvent =
    | React.MouseEvent<HTMLElement>
    | React.KeyboardEvent<HTMLElement>;

export interface TreeViewItem {
    id: string;
    label: React.ReactNode;
    textValue?: string;
    icon?: IconValue;
    expandedIcon?: IconValue;
    badge?: React.ReactNode;
    isDisabled?: boolean;
    children?: TreeViewItem[];
    hasLazyChildren?: boolean;
}

export interface TreeViewItemState {
    level: number;
    isExpandable: boolean;
    isExpanded: boolean;
    isSelected: boolean;
    isDisabled: boolean;
}

export interface TreeViewLabels {
    loading: string;
    loadError: string;
    retry: string;
}

export interface TreeViewProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        SlotProps<TreeViewSlot> {
    items: TreeViewItem[];
    selectionMode?: TreeViewSelectionMode;
    selectedIds?: string[];
    defaultSelectedIds?: string[];
    onSelectedIdsChange?: (selectedIds: string[]) => void;
    expandedIds?: string[];
    defaultExpandedIds?: string[];
    onExpandedIdsChange?: (expandedIds: string[]) => void;
    onItemClick?: (item: TreeViewItem, event: TreeViewEvent) => void;
    onLoadChildren?: (item: TreeViewItem) => unknown;
    shouldExpandOnClick?: boolean;
    renderItem?: (
        item: TreeViewItem,
        state: TreeViewItemState
    ) => React.ReactNode;
    renderActions?: (item: TreeViewItem) => React.ReactNode;
    showGuides?: boolean;
    showCheckboxes?: boolean;
    size?: TreeViewSize;
    expandIcon?: IconValue;
    checkIcon?: IconValue;
    labels?: Partial<TreeViewLabels>;
    ariaLabel?: string;
}

export interface TreeRow {
    type: 'item' | 'loading' | 'error';
    item: TreeViewItem;
    parentId: string | null;
    level: number;
    position: number;
    setSize: number;
    isExpandable: boolean;
    isExpanded: boolean;
}
