import { IconValue } from '../Icon';
import { SplitterLabels, SplitterOrientation, SplitterVariant } from './types';

export const DEFAULT_MIN_SIZE = 10;
export const DEFAULT_MAX_SIZE = 100;
export const LARGE_STEP_FACTOR = 4;

export const DEFAULT_GAPS = {
    plain: '1px',
    framed: '1px',
    separated: '8px',
} as const;

export const HAS_LINE: Record<SplitterVariant, boolean> = {
    plain: true,
    framed: true,
    separated: false,
};

export const STEP_ICONS: Record<
    SplitterOrientation,
    { back: IconValue; forward: IconValue }
> = {
    horizontal: { back: 'chevron-left', forward: 'chevron-right' },
    vertical: { back: 'chevron-up', forward: 'chevron-down' },
};

export const RESIZE_CURSORS: Record<
    SplitterOrientation,
    { both: string; back: string; forward: string }
> = {
    horizontal: { both: 'col-resize', back: 'w-resize', forward: 'e-resize' },
    vertical: { both: 'row-resize', back: 'n-resize', forward: 's-resize' },
};

export const getDefaultLabels = (
    orientation: SplitterOrientation
): SplitterLabels => {
    const isHorizontal = orientation === 'horizontal';

    return {
        handle: (index) => `Resize panels ${index + 1} and ${index + 2}`,
        stepBack: () => `Move divider ${isHorizontal ? 'left' : 'up'}`,
        stepForward: () => `Move divider ${isHorizontal ? 'right' : 'down'}`,
        size: (size) => `${Math.round(size)}%`,
    };
};
