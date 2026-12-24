import { createConfigurable } from '../../config';

export type StatTileSlot =
    | 'bar'
    | 'change'
    | 'chart'
    | 'dots'
    | 'goal'
    | 'goalLabel'
    | 'header'
    | 'layout'
    | 'main'
    | 'meta'
    | 'previous'
    | 'sparkline'
    | 'sparklineDot'
    | 'sparklineLabel'
    | 'value';

export const { configure: configureStatTile, useSlot: useStatTileSlot } =
    createConfigurable<StatTileSlot>('StatTile');
