import { TimelineEntry } from '../types';

const HOUR = 3600000;
const DAY = 24 * HOUR;
const MONTH = 30.44 * DAY;
const YEAR = 365.25 * DAY;
const MAX_LABELS = 6;
const MINOR_TICKS = 4;
const NODE_SPACE = 8;
const LOCALE = 'en-US';

type Unit = 'hour' | 'day' | 'month' | 'year';

const STEPS: { unit: Unit; size: number; duration: number }[] = [
    ...[1, 3, 6, 12].map((size) => ({
        unit: 'hour' as const,
        size,
        duration: size * HOUR,
    })),
    ...[1, 2, 7, 14].map((size) => ({
        unit: 'day' as const,
        size,
        duration: size * DAY,
    })),
    ...[1, 2, 3, 6].map((size) => ({
        unit: 'month' as const,
        size,
        duration: size * MONTH,
    })),
    ...[1, 2, 5, 10, 25, 50, 100].map((size) => ({
        unit: 'year' as const,
        size,
        duration: size * YEAR,
    })),
];

const FORMATS: Record<Unit, Intl.DateTimeFormatOptions> = {
    hour: { hour: 'numeric' },
    day: { day: 'numeric', month: 'short' },
    month: { month: 'short' },
    year: { year: 'numeric' },
};

export interface RulerTick {
    position: number;
    label?: string;
}

export interface RulerScale {
    positions: number[];
    levels: number[];
    ticks: RulerTick[];
}

const getFirstDate = (time: number, unit: Unit, size: number) => {
    const date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth();
    switch (unit) {
        case 'hour':
            return new Date(
                year,
                month,
                date.getDate(),
                Math.floor(date.getHours() / size) * size
            );
        case 'day':
            return new Date(year, month, date.getDate());
        case 'month':
            return new Date(year, Math.floor(month / size) * size);
        default:
            return new Date(Math.floor(year / size) * size, 0);
    }
};

const addStep = (date: Date, unit: Unit, size: number) => {
    const next = new Date(date);
    switch (unit) {
        case 'hour':
            next.setHours(next.getHours() + size);
            break;
        case 'day':
            next.setDate(next.getDate() + size);
            break;
        case 'month':
            next.setMonth(next.getMonth() + size);
            break;
        default:
            next.setFullYear(next.getFullYear() + size);
    }
    return next;
};

const getTicks = (
    start: number,
    end: number,
    formatDate?: (date: Date) => string
) => {
    const range = end - start;
    const step =
        STEPS.find(({ duration }) => range / duration <= MAX_LABELS) ??
        STEPS[STEPS.length - 1];
    const format =
        formatDate ??
        ((date: Date) => date.toLocaleString(LOCALE, FORMATS[step.unit]));
    const toPosition = (time: number) => ((time - start) / range) * 100;
    const ticks: RulerTick[] = [];

    let date = getFirstDate(start, step.unit, step.size);
    while (date.getTime() <= end) {
        const next = addStep(date, step.unit, step.size);
        const gap = (next.getTime() - date.getTime()) / MINOR_TICKS;
        for (let index = 0; index < MINOR_TICKS; index += 1) {
            ticks.push({
                position: toPosition(date.getTime() + gap * index),
                label: index === 0 ? format(date) : undefined,
            });
        }
        date = next;
    }
    return ticks.filter(({ position }) => position >= 0 && position <= 100);
};

const getLevels = (positions: number[]) => {
    const levelEnds: number[] = [];
    const levels: number[] = [];
    positions
        .map((position, index) => ({ position, index }))
        .sort((first, second) => first.position - second.position)
        .forEach(({ position, index }) => {
            const free = levelEnds.findIndex(
                (end) => position - end >= NODE_SPACE
            );
            const level = free === -1 ? levelEnds.length : free;
            levelEnds[level] = position;
            levels[index] = level;
        });
    return levels;
};

export const getRulerScale = (
    entries: TimelineEntry[],
    formatDate?: (date: Date) => string
): RulerScale => {
    const times = entries.map(({ dateTime }) => new Date(dateTime).getTime());
    const hasDates = times.every((time) => !Number.isNaN(time));
    const first = Math.min(...times);
    const last = Math.max(...times);

    if (!hasDates || first === last) {
        const positions = entries.map((_, index) =>
            entries.length > 1 ? (index / (entries.length - 1)) * 100 : 50
        );
        const count = Math.max(entries.length - 1, 1) * MINOR_TICKS;
        return {
            positions,
            levels: getLevels(positions),
            ticks: Array.from({ length: count + 1 }, (_, index) => ({
                position: (index / count) * 100,
            })),
        };
    }

    const positions = times.map(
        (time) => ((time - first) / (last - first)) * 100
    );
    return {
        positions,
        levels: getLevels(positions),
        ticks: getTicks(first, last, formatDate),
    };
};
