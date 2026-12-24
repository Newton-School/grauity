import { grauityIconSizeName } from '../../core';
import { IconTileSize } from './types';

export const ICON_TILE_SIZE_MAPPING: Record<
    IconTileSize,
    { box: string; radius: number; iconSize: grauityIconSizeName }
> = {
    small: { box: '32px', radius: 8, iconSize: '16' },
    medium: { box: '40px', radius: 8, iconSize: '20' },
    large: { box: '48px', radius: 12, iconSize: '24' },
    'extra-large': { box: '64px', radius: 16, iconSize: '28' },
};
