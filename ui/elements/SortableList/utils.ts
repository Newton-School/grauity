import { clamp } from '../../../hooks/useSwipe';
import { OVERSHOOT, SCROLL_EDGE, SCROLL_SPEED } from './constants';
import { SortableSlot } from './types';

const INTERACTIVE_SELECTOR =
    'a, button, input, select, textarea, summary, [contenteditable="true"], [data-no-drag]';

export const moveItem = <T>(items: T[], from: number, to: number): T[] => {
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    return next;
};

export const isInteractiveTarget = (
    target: EventTarget | null,
    container: Element
) => {
    if (!container.contains(target as Node | null)) {
        return true;
    }
    const interactive = (target as Element).closest(INTERACTIVE_SELECTOR);
    return (
        !!interactive &&
        interactive !== container &&
        container.contains(interactive)
    );
};

export const getTargetIndex = (
    slots: SortableSlot[],
    from: number,
    offset: number
) => {
    const start = slots[from].start + offset;
    const end = slots[from].end + offset;
    let target = from;
    slots.forEach((slot, index) => {
        const middle = slot.start + slot.size / 2;
        if (index > from && end > middle) {
            target = Math.max(target, index);
        }
        if (index < from && start < middle) {
            target = Math.min(target, index);
        }
    });
    return target;
};

export const getSlotOffset = (
    slots: SortableSlot[],
    from: number,
    to: number
) =>
    to > from
        ? slots[to].end - slots[from].end
        : slots[to].start - slots[from].start;

export const getNeighbourShift = (
    slots: SortableSlot[],
    from: number,
    to: number,
    index: number
) => {
    const gap = slots.length > 1 ? slots[1].start - slots[0].end : 0;
    const distance = slots[from].size + gap;
    if (index > from && index <= to) {
        return -distance;
    }
    if (index < from && index >= to) {
        return distance;
    }
    return 0;
};

export const dampen = (offset: number, min: number, max: number) => {
    const inside = clamp(offset, min, max);
    const extra = offset - inside;
    return (
        inside +
        Math.sign(extra) *
            OVERSHOOT *
            (1 - 1 / (Math.abs(extra) / (OVERSHOOT * 4) + 1))
    );
};

export const getScrollParent = (element: Element, isVertical: boolean) => {
    let node = element.parentElement;
    while (node && node !== document.body) {
        const { overflowX, overflowY } = window.getComputedStyle(node);
        const canScroll = isVertical
            ? node.scrollHeight > node.clientHeight
            : node.scrollWidth > node.clientWidth;
        if (
            canScroll &&
            /auto|scroll|overlay/.test(isVertical ? overflowY : overflowX)
        ) {
            return node;
        }
        node = node.parentElement;
    }
    return document.scrollingElement ?? document.documentElement;
};

export const getVisibleRange = (scroller: Element, isVertical: boolean) => {
    if (scroller === (document.scrollingElement ?? document.documentElement)) {
        return {
            start: 0,
            end: isVertical ? window.innerHeight : window.innerWidth,
        };
    }
    const rect = scroller.getBoundingClientRect();
    return isVertical
        ? { start: rect.top, end: rect.bottom }
        : { start: rect.left, end: rect.right };
};

export const getScrollSpeed = (
    pointer: number,
    range: { start: number; end: number }
) => {
    const edge = Math.min(SCROLL_EDGE, (range.end - range.start) / 4);
    const getIntensity = (distance: number) =>
        clamp((edge - distance) / edge, 0, 1) ** 1.5;
    return (
        SCROLL_SPEED *
        (getIntensity(range.end - pointer) -
            getIntensity(pointer - range.start))
    );
};
