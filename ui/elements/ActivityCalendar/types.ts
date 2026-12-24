import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type ActivityCalendarSlot } from './config';

export interface ActivityDay {
    date: string;
    level: number;
    count?: number;
}

export type ActivityCalendarVariant = 'grid' | 'week';

export type ActivityCalendarSize = 'small' | 'medium' | 'large';

export interface ActivityCalendarLabels {
    less: string;
    more: string;
    active: string;
    inactive: string;
    upcoming: string;
    getCount: (count: number) => string;
}

export interface ActivityCalendarProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'color'>,
        SlotProps<ActivityCalendarSlot> {
    days: ActivityDay[];
    endDate: string;
    startDate?: string;
    today?: string;
    variant?: ActivityCalendarVariant;
    color?: ComponentColor;
    size?: ActivityCalendarSize;
    weekStartsOn?: 0 | 1;
    locale?: string;
    showMonthLabels?: boolean;
    showWeekdayLabels?: boolean;
    showLegend?: boolean;
    shouldAnimateOnMount?: boolean;
    legend?: React.ReactNode;
    footer?: React.ReactNode;
    activeIcon?: IconValue;
    labels?: Partial<ActivityCalendarLabels>;
    getDayLabel?: (day: ActivityDay) => string;
    renderTooltip?: (day: ActivityDay, label: string) => React.ReactNode;
    onDayClick?: (day: ActivityDay) => void;
    summary?: string;
    ariaLabel?: string;
}

export interface ActivityCell extends ActivityDay {
    label: string;
}

export interface ActivityViewProps
    extends Pick<
        ActivityCalendarProps,
        | 'today'
        | 'showMonthLabels'
        | 'showWeekdayLabels'
        | 'showLegend'
        | 'shouldAnimateOnMount'
        | 'legend'
        | 'footer'
        | 'activeIcon'
        | 'renderTooltip'
        | 'onDayClick'
    > {
    cells: ActivityCell[];
    color: ComponentColor;
    size: ActivityCalendarSize;
    weekStartsOn: 0 | 1;
    locale: string;
    labels: ActivityCalendarLabels;
    ariaLabel: string;
    summaryId: string;
}
