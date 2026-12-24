import { grauityIconName } from '../../core';
import { SpacingValue } from '../Layout/types';
import { StatTileChange, StatTileDirection, StatTileSize } from './types';

export const EMPTY_VALUE = '–';

export const STAT_TILE_DIRECTION_MAPPING: Record<
    StatTileDirection,
    { icon: grauityIconName; text: string; color: StatTileChange['color'] }
> = {
    up: { icon: 'arrow-up', text: 'Up', color: 'success' },
    down: { icon: 'arrow-down', text: 'Down', color: 'error' },
    flat: { icon: 'arrow-right', text: 'No change', color: 'neutral' },
};

export const STAT_TILE_SIZE_MAPPING: Record<
    StatTileSize,
    {
        fontSize: number;
        lineHeight: number;
        chartHeight: number;
        padding: SpacingValue;
    }
> = {
    small: { fontSize: 24, lineHeight: 28, chartHeight: 36, padding: '16px' },
    medium: { fontSize: 32, lineHeight: 36, chartHeight: 48, padding: '20px' },
    large: { fontSize: 48, lineHeight: 52, chartHeight: 96, padding: '24px' },
};

export const DOT_ROWS = 6;
