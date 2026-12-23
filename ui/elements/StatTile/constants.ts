import { grauityIconName } from 'ui/core';

import { StatTileChange, StatTileColor, StatTileDirection } from './types';

export const EMPTY_VALUE = '–';

export const STAT_TILE_DIRECTION_MAPPING: Record<
    StatTileDirection,
    { icon: grauityIconName; text: string; color: StatTileChange['color'] }
> = {
    up: { icon: 'arrow-up', text: 'Up', color: 'success' },
    down: { icon: 'arrow-down', text: 'Down', color: 'error' },
    flat: { icon: 'arrow-right', text: 'No change', color: 'neutral' },
};

export const STAT_TILE_COLOR_MAPPING: Record<
    StatTileColor,
    { background: string; text: string }
> = {
    neutral: {
        background: 'var(--bg-subtle-tertiary-default, #edeff3)',
        text: 'var(--text-emphasis-secondary-default, #5b6271)',
    },
    brand: {
        background: 'var(--bg-subtle-brand-default, #e5f1ff)',
        text: 'var(--text-emphasis-brand-default, #0673f9)',
    },
    success: {
        background: 'var(--bg-subtle-success-default, #d9fced)',
        text: 'var(--text-emphasis-success-default, #007a51)',
    },
    warning: {
        background: 'var(--bg-subtle-warning-default, #fff1e5)',
        text: 'var(--text-emphasis-warning-default, #de5a02)',
    },
    error: {
        background: 'var(--bg-subtle-error-default, #ffe5e7)',
        text: 'var(--text-emphasis-error-default, #d22d3a)',
    },
    yellow: {
        background: 'var(--bg-subtle-yellow-default, #fff3d6)',
        text: 'var(--text-emphasis-yellow-default, #d17300)',
    },
    purple: {
        background: 'var(--bg-subtle-purple-default, #f5e5ff)',
        text: 'var(--text-emphasis-purple-default, #6138d3)',
    },
};
