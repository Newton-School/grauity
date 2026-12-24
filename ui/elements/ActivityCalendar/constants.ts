import { ActivityCalendarLabels, ActivityCalendarSize } from './types';

export const DEFAULT_ACTIVITY_LABELS: ActivityCalendarLabels = {
    less: 'Less',
    more: 'More',
    active: 'Active',
    inactive: 'No activity',
    upcoming: 'not reached yet',
    getCount: (count) => `${count} ${count === 1 ? 'activity' : 'activities'}`,
};

export const LEVELS = [0, 1, 2, 3, 4];

export const LEVEL_MIX: Record<number, number> = {
    1: 28,
    2: 52,
    3: 76,
    4: 100,
};

export const CELL_SIZES: Record<
    ActivityCalendarSize,
    { cell: number; gap: number; radius: number; mark: number }
> = {
    small: { cell: 10, gap: 3, radius: 3, mark: 28 },
    medium: { cell: 12, gap: 3, radius: 3, mark: 36 },
    large: { cell: 16, gap: 4, radius: 4, mark: 44 },
};
