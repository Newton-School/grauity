import React from 'react';

export interface StreakDay {
    date: string;
    level: number;
    count?: number;
}

export type StreakCalendarVariant = 'grid' | 'week';

export interface StreakCalendarProps
    extends React.HTMLAttributes<HTMLDivElement> {
    days: StreakDay[];
    endDate: string;
    startDate?: string;
    today?: string;
    variant?: StreakCalendarVariant;
    weekStartsOn?: 0 | 1;
    locale?: string;
    getDayLabel?: (day: StreakDay) => string;
    summary?: string;
    ariaLabel?: string;
}

export interface StreakCell extends StreakDay {
    label: string;
}

export interface StreakViewProps {
    cells: StreakCell[];
    today?: string;
    weekStartsOn: 0 | 1;
    locale: string;
    ariaLabel: string;
    summaryId: string;
}
