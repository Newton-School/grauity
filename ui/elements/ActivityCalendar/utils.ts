import { ActivityCalendarLabels, ActivityCell, ActivityDay } from './types';

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DAYS_IN_WEEK = 7;
const MAX_LEVEL = 4;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const toDateString = (time: number): string =>
    new Date(time).toISOString().slice(0, 10);

const toTime = (date: string): number => {
    if (!DATE_PATTERN.test(date ?? '')) {
        return NaN;
    }
    const [year, month, day] = date.split('-').map(Number);
    const time = Date.UTC(year, month - 1, day);
    return toDateString(time) === date ? time : NaN;
};

export const isValidDate = (date: string): boolean =>
    !Number.isNaN(toTime(date));

export const addDays = (date: string, amount: number): string =>
    toDateString(toTime(date) + amount * DAY_IN_MS);

export const getWeekday = (date: string): number =>
    new Date(toTime(date)).getUTCDay();

export const getWeekOffset = (date: string, weekStartsOn: number): number =>
    (getWeekday(date) - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK;

export const getDatesBetween = (start: string, end: string): string[] => {
    const count = Math.round((toTime(end) - toTime(start)) / DAY_IN_MS) + 1;
    return count > 0
        ? Array.from({ length: count }, (_, index) => addDays(start, index))
        : [];
};

export const createDateFormatter = (
    locale: string,
    options: Intl.DateTimeFormatOptions
) => {
    const formatter = new Intl.DateTimeFormat(locale, {
        ...options,
        timeZone: 'UTC',
    });
    return (date: string) => formatter.format(toTime(date));
};

export const toDay = ({ date, level, count }: ActivityCell): ActivityDay => ({
    date,
    level,
    count,
});

const getActivityText = (
    { count, level }: ActivityDay,
    labels: ActivityCalendarLabels
): string => {
    if (typeof count === 'number' && count > 0) {
        return labels.getCount(count);
    }
    return level > 0 ? labels.active : labels.inactive;
};

export const getCells = (
    days: ActivityDay[],
    dates: string[],
    locale: string,
    labels: ActivityCalendarLabels,
    getDayLabel?: (day: ActivityDay) => string
): ActivityCell[] => {
    const daysByDate = new Map(days.map((day) => [day.date, day]));
    const formatDate = createDateFormatter(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    return dates.map((date) => {
        const day = daysByDate.get(date);
        const level = Math.round(Number(day?.level)) || 0;
        const cell = {
            date,
            count: day?.count,
            level: Math.min(Math.max(level, 0), MAX_LEVEL),
        };
        return {
            ...cell,
            label: getDayLabel
                ? getDayLabel(cell)
                : `${getActivityText(cell, labels)} on ${formatDate(date)}`,
        };
    });
};

const pluralizeDays = (count: number, noun: string) =>
    `${count} ${noun}${count === 1 ? '' : 's'}`;

export const getSummary = (cells: ActivityCell[], locale: string): string => {
    const formatDate = createDateFormatter(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    let current = 0;
    let longest = 0;
    let active = 0;
    cells.forEach(({ level }) => {
        current = level > 0 ? current + 1 : 0;
        active += level > 0 ? 1 : 0;
        longest = Math.max(longest, current);
    });
    const first = formatDate(cells[0].date);
    const last = formatDate(cells[cells.length - 1].date);
    return `${pluralizeDays(
        active,
        'active day'
    )} from ${first} to ${last}. Longest streak: ${pluralizeDays(
        longest,
        'day'
    )}.`;
};

export const getWeekdayRows = (
    cells: ActivityCell[],
    weekStartsOn: number
): (ActivityCell | null)[][] => {
    const offset = getWeekOffset(cells[0].date, weekStartsOn);
    const weekCount = Math.ceil((offset + cells.length) / DAYS_IN_WEEK);
    return Array.from({ length: DAYS_IN_WEEK }, (_, weekday) =>
        Array.from(
            { length: weekCount },
            (__, week) => cells[week * DAYS_IN_WEEK + weekday - offset] ?? null
        )
    );
};

export const getMonthSpans = (rows: (ActivityCell | null)[][]) => {
    const spans: { date: string; span: number }[] = [];
    rows[0].forEach((_, week) => {
        const { date } = rows.map((row) => row[week]).find(Boolean);
        const last = spans[spans.length - 1];
        if (last && last.date.slice(0, 7) === date.slice(0, 7)) {
            last.span += 1;
        } else {
            spans.push({ date, span: 1 });
        }
    });
    return spans;
};

export const getTargetDate = (
    key: string,
    isWholeRange: boolean,
    date: string,
    firstDate: string,
    lastDate: string
): string | null => {
    const isInRange = (target: string) =>
        target >= firstDate && target <= lastDate;
    const steps: Record<string, number> = {
        ArrowUp: -1,
        ArrowDown: 1,
        ArrowLeft: -DAYS_IN_WEEK,
        ArrowRight: DAYS_IN_WEEK,
    };
    if (steps[key]) {
        const target = addDays(date, steps[key]);
        return isInRange(target) ? target : date;
    }
    if (key !== 'Home' && key !== 'End') {
        return null;
    }
    const edge = key === 'Home' ? firstDate : lastDate;
    if (isWholeRange) {
        return edge;
    }
    const shift = (getWeekday(date) - getWeekday(edge) + 7) % 7;
    const isBeforeEdge = key === 'End' && shift > 0;
    return addDays(edge, isBeforeEdge ? shift - DAYS_IN_WEEK : shift);
};
