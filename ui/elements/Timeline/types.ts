import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type TimelineSlot } from './config';

export type TimelineVariant =
    | 'line'
    | 'river'
    | 'metro'
    | 'orbit'
    | 'tunnel'
    | 'ruler';
export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineStatus = 'completed' | 'current' | 'pending' | 'failed';
export type TimelineAlign = 'left' | 'right' | 'alternate';
export type TimelineSize = 'small' | 'medium';
export type TimelineTimestampPosition = 'inline' | 'end' | 'start';

export interface TimelineAttachment {
    id?: string | number;
    label: React.ReactNode;
    description?: React.ReactNode;
    icon?: IconValue;
    media?: React.ReactNode;
    color?: ComponentColor;
    details?: React.ReactNode;
    href?: string;
    target?: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface TimelineTrack {
    id: string;
    label: React.ReactNode;
    color?: ComponentColor;
}

export interface TimelineItemProps
    extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title' | 'color'> {
    title?: React.ReactNode;
    description?: React.ReactNode;
    timestamp?: React.ReactNode;
    dateTime?: string;
    status?: TimelineStatus;
    statusLabel?: string;
    icon?: IconValue;
    color?: ComponentColor;
    marker?: React.ReactNode;
    details?: React.ReactNode;
    attachments?: (TimelineAttachment | React.ReactElement)[];
    track?: string | string[];
    children?: React.ReactNode;
}

export interface TimelineEntry extends TimelineItemProps {
    entryKey: string;
}

export interface TimelineItemData
    extends Omit<TimelineItemProps, 'id' | 'content' | 'children'> {
    id?: string | number;
    content?: React.ReactNode;
}

export interface TimelineProps
    extends React.HTMLAttributes<HTMLDivElement>,
        SlotProps<TimelineSlot> {
    items?: TimelineItemData[];
    variant?: TimelineVariant;
    orientation?: TimelineOrientation;
    align?: TimelineAlign;
    size?: TimelineSize;
    timestampPosition?: TimelineTimestampPosition;
    completedColor?: ComponentColor;
    tracks?: TimelineTrack[];
    activeIndex?: number;
    defaultActiveIndex?: number;
    onActiveIndexChange?: (index: number) => void;
    formatDate?: (date: Date) => string;
    maxVisibleAttachments?: number;
    moreAttachmentsText?: (hiddenCount: number) => string;
    lessAttachmentsText?: string;
    detailsLabel?: string;
    maxVisibleItems?: number;
    showMoreText?: string | ((hiddenCount: number) => string);
    showLessText?: string;
    loading?: boolean;
    loadingLabel?: string;
    loadingItemCount?: number;
    ariaLabel?: string;
}

export interface TimelineVariantProps
    extends Pick<
        TimelineProps,
        | 'tracks'
        | 'activeIndex'
        | 'defaultActiveIndex'
        | 'onActiveIndexChange'
        | 'formatDate'
        | 'ariaLabel'
    > {
    id: string;
    entries: TimelineEntry[];
}

export interface TimelineContextValue
    extends Required<
        Pick<
            TimelineProps,
            | 'maxVisibleAttachments'
            | 'moreAttachmentsText'
            | 'lessAttachmentsText'
            | 'detailsLabel'
        >
    > {
    orientation: TimelineOrientation;
    size: TimelineSize;
    timestampPosition: TimelineTimestampPosition;
    completedColor: ComponentColor;
}

export interface StyledTimelineListProps {
    $orientation: TimelineOrientation;
    $align: TimelineAlign;
    $size: TimelineSize;
    $timestampPosition: TimelineTimestampPosition;
    $revealFrom?: number;
}

export interface StyledTimelineMarkerProps {
    $size: TimelineSize;
    $status?: TimelineStatus;
    $color?: ComponentColor;
}
