import { Placement, Side } from '@floating-ui/dom';

import { MENU_LABEL_ATTRIBUTE } from './constants';
import { MenuEntry } from './types';

export const getMenuItems = (menu: HTMLElement | null): HTMLElement[] =>
    menu
        ? Array.from(menu.querySelectorAll<HTMLElement>('[role^="menuitem"]'))
        : [];

export const getItemText = (item: HTMLElement): string =>
    (item.querySelector(`[${MENU_LABEL_ATTRIBUTE}]`)?.textContent ?? '')
        .trim()
        .toLowerCase();

export const findTypeaheadMatch = (
    labels: string[],
    query: string,
    currentIndex: number
): number => {
    const isRepeated = query
        .split('')
        .every((character) => character === query[0]);
    const search = isRepeated ? query[0] : query;
    const start =
        search.length === 1 ? currentIndex + 1 : Math.max(currentIndex, 0);

    for (let offset = 0; offset < labels.length; offset += 1) {
        const index = (start + offset) % labels.length;
        if (labels[index].startsWith(search)) {
            return index;
        }
    }
    return -1;
};

export const getEntryByKey = (entries: MenuEntry[], key: string): MenuEntry => {
    const [entryIndex, itemIndex] = key.split('-').map(Number);
    const entry = entries[entryIndex];

    return entry?.type === 'group' && itemIndex !== undefined
        ? entry.items[itemIndex]
        : entry;
};

const OPPOSITE_SIDES: Record<Side, string> = {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
};

export const getTransformOrigin = (placement: Placement): string => {
    const [side, alignment] = placement.split('-') as [Side, string?];
    const isVertical = side === 'top' || side === 'bottom';
    const alignmentOrigins: Record<string, string> = isVertical
        ? { start: 'left', end: 'right' }
        : { start: 'top', end: 'bottom' };

    return `${OPPOSITE_SIDES[side]} ${alignmentOrigins[alignment] ?? 'center'}`;
};

export const getNextIndex = (
    key: string,
    currentIndex: number,
    count: number
): number | null => {
    if (count === 0) {
        return null;
    }
    switch (key) {
        case 'ArrowDown':
            return (currentIndex + 1) % count;
        case 'ArrowUp':
            return currentIndex <= 0 ? count - 1 : currentIndex - 1;
        case 'Home':
            return 0;
        case 'End':
            return count - 1;
        default:
            return null;
    }
};
