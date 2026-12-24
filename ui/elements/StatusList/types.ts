import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type StatusListSlot } from './config';

export type StatusListStatus =
    | 'success'
    | 'error'
    | 'warning'
    | 'running'
    | 'pending'
    | 'locked';

export type StatusListItemId = string | number;

export interface StatusListStatusConfig {
    label: string;
    icon: IconValue;
    color: ComponentColor;
}

export interface StatusListDetail {
    label: React.ReactNode;
    value: React.ReactNode;
    isCode?: boolean;
    color?: ComponentColor;
}

export interface StatusListItem {
    id: StatusListItemId;
    status: StatusListStatus;
    title: React.ReactNode;
    description?: React.ReactNode;
    statusLabel?: string;
    icon?: IconValue;
    color?: ComponentColor;
    meta?: React.ReactNode;
    suffix?: React.ReactNode;
    details?: StatusListDetail[];
    content?: React.ReactNode;
}

export type StatusListStatusOverrides = Partial<
    Record<StatusListStatus, Partial<StatusListStatusConfig>>
>;

export interface StatusListProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'>,
        SlotProps<StatusListSlot> {
    items: StatusListItem[];
    title?: React.ReactNode;
    actions?: React.ReactNode;
    summary?: React.ReactNode;
    getSummary?: (items: StatusListItem[]) => string;
    showSummaryBar?: boolean;
    showStatusLabel?: boolean;
    statuses?: StatusListStatusOverrides;
    expandedIds?: StatusListItemId[];
    defaultExpandedIds?: StatusListItemId[];
    onExpandedIdsChange?: (expandedIds: StatusListItemId[]) => void;
    isSingleOpen?: boolean;
    expandIcon?: IconValue;
    emptyStateMessage?: React.ReactNode;
    emptyDetailLabel?: React.ReactNode;
    ariaLabel?: string;
}

export interface StatusListRowProps
    extends Pick<
        StatusListProps,
        'showStatusLabel' | 'expandIcon' | 'emptyDetailLabel'
    > {
    item: StatusListItem;
    config: StatusListStatusConfig;
    isExpanded: boolean;
    hasExpandSpace: boolean;
    onToggle: () => void;
}
