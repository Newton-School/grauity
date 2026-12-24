import { IconValue } from '../Icon';
import {
    SortableListLabels,
    SortableListOrientation,
    SortableListSize,
} from './types';

export const TOUCH_LIFT_DELAY = 220;
export const SCROLL_EDGE = 56;
export const SCROLL_SPEED = 1.1;
export const LIFT_GROWTH = 12;
export const MAX_LIFT_SCALE = 1.05;
export const OVERSHOOT = 14;

export const SORTABLE_SIZES: Record<
    SortableListSize,
    { padding: string; gap: string; controlOffset: string; minHeight: string }
> = {
    small: {
        padding: 'var(--spacing-4px, 4px) var(--spacing-12px, 12px)',
        gap: 'var(--spacing-4px, 4px)',
        controlOffset: 'calc(-1 * var(--spacing-8px, 8px))',
        minHeight: '42px',
    },
    medium: {
        padding: 'var(--spacing-12px, 12px)',
        gap: 'var(--spacing-8px, 8px)',
        controlOffset: 'calc(-1 * var(--spacing-4px, 4px))',
        minHeight: '56px',
    },
};

export const MOVE_ICONS: Record<
    SortableListOrientation,
    { previous: IconValue; next: IconValue }
> = {
    vertical: { previous: 'chevron-up', next: 'chevron-down' },
    horizontal: { previous: 'chevron-left', next: 'chevron-right' },
};

export const getDefaultLabels = (
    orientation: SortableListOrientation
): SortableListLabels => {
    const isVertical = orientation === 'vertical';

    return {
        handle: (label) => `Reorder ${label}`,
        movePrevious: (label) => `Move ${label} ${isVertical ? 'up' : 'left'}`,
        moveNext: (label) => `Move ${label} ${isVertical ? 'down' : 'right'}`,
        itemRole: 'sortable item',
        instructions:
            'Press Space or Enter to pick up the item. Use the arrow keys to move it. Press Space or Enter to drop it, or Escape to cancel.',
        lifted: ({ label, position, total }) =>
            `Picked up ${label}. Position ${position} of ${total}.`,
        moved: ({ label, position, total }) =>
            `${label} is now at position ${position} of ${total}.`,
        dropped: ({ label, position, total }) =>
            `Dropped ${label} at position ${position} of ${total}.`,
        cancelled: ({ label, position, total }) =>
            `Cancelled. ${label} is back at position ${position} of ${total}.`,
    };
};
