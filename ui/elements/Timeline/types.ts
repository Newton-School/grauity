import React from 'react';

import { grauityIconName } from '../../core';

export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineStatus = 'completed' | 'current' | 'pending' | 'failed';
export type TimelineAlign = 'left' | 'right' | 'alternate';
export type TimelineSize = 'small' | 'medium';

export interface TimelineItemProps
    extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
    title?: React.ReactNode;
    description?: React.ReactNode;
    timestamp?: React.ReactNode;
    dateTime?: string;
    status?: TimelineStatus;
    statusLabel?: string;
    icon?: grauityIconName;
    marker?: React.ReactNode;
    children?: React.ReactNode;
}

export interface TimelineItemData
    extends Omit<TimelineItemProps, 'id' | 'content' | 'children'> {
    id?: string | number;
    content?: React.ReactNode;
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
    items?: TimelineItemData[];
    orientation?: TimelineOrientation;
    align?: TimelineAlign;
    size?: TimelineSize;
    maxVisibleItems?: number;
    showMoreLabel?: string;
    showLessLabel?: string;
    isLoading?: boolean;
    ariaLabel?: string;
}

export interface TimelineContextValue {
    orientation: TimelineOrientation;
    size: TimelineSize;
}

export interface StyledTimelineListProps {
    $orientation: TimelineOrientation;
    $align: TimelineAlign;
    $size: TimelineSize;
    $revealFrom?: number;
}

export interface StyledTimelineMarkerProps {
    $size: TimelineSize;
    $status?: TimelineStatus;
}
