import React from 'react';

import { MOTION_DURATIONS, MOTION_EASINGS } from '../../foundations';
import { PART_COLORS } from './constants';
import {
    ProgressBarColor,
    ProgressPart,
    ProgressThreshold,
    ResolvedPart,
} from './types';

export const hasContent = (node: React.ReactNode) =>
    node === 0 || Boolean(node);

export const getProgress = (value: number, max: number) => {
    const safeMax = max > 0 ? max : 0;
    const safeValue = Math.min(Math.max(Number(value) || 0, 0), safeMax);

    return {
        percent: safeMax === 0 ? 0 : (safeValue / safeMax) * 100,
        ariaProps: {
            'aria-valuemin': 0,
            'aria-valuemax': safeMax,
            'aria-valuenow': safeValue,
        },
    };
};

export const toPercent = (value: number, max: number) =>
    getProgress(value, max).percent;

const sortThresholds = (thresholds: ProgressThreshold[]) =>
    [...thresholds].sort((first, second) => first.from - second.from);

export const getThresholdColor = (
    thresholds: ProgressThreshold[] | undefined,
    value: number,
    fallback: ProgressBarColor
) =>
    sortThresholds(thresholds ?? [])
        .filter(({ from }) => value >= from)
        .pop()?.color ?? fallback;

export const getThresholdBands = (
    thresholds: ProgressThreshold[] | undefined,
    max: number
) =>
    sortThresholds(thresholds ?? []).map(({ from, color }, index, sorted) => ({
        color,
        start: toPercent(from, max),
        end:
            index === sorted.length - 1
                ? 100
                : toPercent(sorted[index + 1].from, max),
    }));

export const getParts = (parts: ProgressPart[], max: number): ResolvedPart[] =>
    parts.reduce<ResolvedPart[]>((resolved, part, index) => {
        const start = resolved[index - 1]?.end ?? 0;
        return [
            ...resolved,
            {
                ...part,
                key: part.id ?? index,
                color:
                    part.color ??
                    PART_COLORS[Math.min(index, PART_COLORS.length - 1)],
                start,
                end: Math.min(100, start + toPercent(part.value, max)),
            },
        ];
    }, []);

const getCurvePoint = (time: number, first: number, second: number) =>
    3 * (1 - time) ** 2 * time * first +
    3 * (1 - time) * time ** 2 * second +
    time ** 3;

const getTimeOfProgress = (progress: number) => {
    const [x1, y1, x2, y2] = MOTION_EASINGS.move;
    let low = 0;
    let high = 1;
    while (high - low > 0.001) {
        const middle = (low + high) / 2;
        if (getCurvePoint(middle, y1, y2) < progress) {
            low = middle;
        } else {
            high = middle;
        }
    }
    return getCurvePoint(high, x1, x2);
};

export const getReachDelay = (
    position: number,
    previousPercent: number,
    percent: number,
    duration: number = MOTION_DURATIONS['400ms']
) => {
    const distance = percent - previousPercent;
    if (distance <= 0 || position < previousPercent || position > percent) {
        return 0;
    }
    const reached = (position - previousPercent) / distance;
    return Math.round(getTimeOfProgress(reached) * duration);
};
