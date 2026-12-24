import { PointerEvent } from 'react';

import { StatTileTrendType, TrendDomain } from '../types';
import { getHeight } from './curve';

export const getDomain = (
    type: StatTileTrendType,
    numbers: number[]
): TrendDomain =>
    type === 'line'
        ? { min: Math.min(...numbers), max: Math.max(...numbers) }
        : { min: Math.min(0, ...numbers), max: Math.max(0, ...numbers) };

export const getShare = (value: number, { min, max }: TrendDomain) =>
    max === min ? 0 : ((value - min) / (max - min)) * 100;

export const getTop = (
    type: StatTileTrendType,
    value: number,
    domain: TrendDomain
) =>
    type === 'line' ? getHeight(value, domain) : 100 - getShare(value, domain);

export const getIndex = (
    type: StatTileTrendType,
    position: number,
    count: number
) => {
    const index =
        type === 'line'
            ? Math.round(position * (count - 1))
            : Math.floor(position * count);
    return Math.max(0, Math.min(count - 1, index));
};

export const getLeft = (
    type: StatTileTrendType,
    index: number,
    count: number
) =>
    type === 'line'
        ? (index / (count - 1)) * 100
        : ((index + 0.5) / count) * 100;

export const getPointerPosition = (
    chart: Element,
    { target, clientX, clientY }: PointerEvent
) => {
    const { left, top, width, height } = chart.getBoundingClientRect();
    const isBehindAction =
        (target as Element).hasAttribute('data-card-action') &&
        clientX >= left &&
        clientX <= left + width &&
        clientY >= top &&
        clientY <= top + height;
    return isBehindAction || chart.contains(target as Element)
        ? Math.max(0, Math.min(1, (clientX - left) / width))
        : null;
};

export const formatNumber = (value: number) => value.toLocaleString('en-US');

export const getDefaultSummary = (values: number[]) =>
    `Trend from ${formatNumber(values[0])} to ${formatNumber(
        values[values.length - 1]
    )}. Lowest ${formatNumber(Math.min(...values))}, highest ${formatNumber(
        Math.max(...values)
    )}.`;
