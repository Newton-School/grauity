import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { CardProps } from '../Card';
import { IconValue } from '../Icon';
import { type StatTileSlot } from './config';

export type StatTileColor = ComponentColor;

export type StatTileDirection = 'up' | 'down' | 'flat';

export type StatTileSize = 'small' | 'medium' | 'large';

export type StatTileTrendType = 'line' | 'bars' | 'dots' | 'change';

export type StatTileChartPosition = 'bottom' | 'side' | 'backdrop';

export type StatTileReadout = 'value' | 'tooltip' | 'none';

export interface StatTileGoal {
    value: number;
    label?: React.ReactNode;
}

export interface StatTileChange {
    value: React.ReactNode;
    direction: StatTileDirection;
    color?: 'success' | 'error' | 'neutral';
    icon?: IconValue;
    label?: string;
}

export interface StatTileProps
    extends Omit<
            CardProps,
            'children' | 'color' | 'ariaLabel' | 'classNames' | 'styles'
        >,
        SlotProps<StatTileSlot> {
    label: React.ReactNode;
    value?: React.ReactNode;
    change?: StatTileChange;
    helpMessage?: React.ReactNode;
    icon?: IconValue;
    color?: StatTileColor;
    size?: StatTileSize;
    iconPosition?: 'left' | 'right';
    trend?: number[];
    trendType?: StatTileTrendType;
    trendLabels?: string[];
    trendGoal?: StatTileGoal;
    previousTrend?: number[];
    trendReadout?: StatTileReadout;
    trendHeight?: number;
    getTrendSummary?: (trend: number[]) => string;
    formatTrendValue?: (value: number, index: number) => React.ReactNode;
    shouldAnimateValue?: boolean;
    chart?: React.ReactNode;
    chartPosition?: StatTileChartPosition;
    footer?: React.ReactNode;
    loading?: boolean;
    loadingLabel?: string;
    emptyValue?: React.ReactNode;
}

export interface TrendProps {
    values: number[];
    type: StatTileTrendType;
    color: ComponentColor;
    height: number;
    labels?: string[];
    formatValue: (value: number, index: number) => React.ReactNode;
    previous?: number[];
    goal?: StatTileGoal;
    summary: string;
    activeIndex: number | null;
    chartRef: React.Ref<HTMLDivElement>;
    hasTooltip: boolean;
    isBackdrop: boolean;
}

export interface TrendShapeProps
    extends Pick<
        TrendProps,
        'values' | 'color' | 'activeIndex' | 'isBackdrop'
    > {
    domain: TrendDomain;
    previous?: number[];
}

export interface TrendDomain {
    min: number;
    max: number;
}
