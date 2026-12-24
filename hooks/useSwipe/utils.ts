import {
    FLICK_DISTANCE,
    FLICK_PROJECTION,
    FLICK_VELOCITY,
    MIN_VELOCITY_TIME,
    NO_DRAG_SELECTOR,
    RUBBER_BAND_LIMIT,
    RUBBER_BAND_STIFFNESS,
    SPRING_FRAME_TIME,
    SPRING_FREQUENCY,
    SPRING_MAX_FRAMES,
    VELOCITY_WINDOW,
} from './constants';
import {
    ReleaseParams,
    SwipeAxis,
    SwipeDirection,
    SwipePoint,
    SwipeSample,
    UseSwipeParams,
} from './types';

export const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), Math.max(min, max));

export const toPixels = (value: number, base: number) =>
    value <= 1 ? value * base : value;

export const getVelocity = (samples: SwipeSample[], now: number) => {
    const windowStart = Math.max(now - VELOCITY_WINDOW, samples[0].time);
    const before = samples.filter((sample) => sample.time <= windowStart);
    const from = before[before.length - 1] ?? samples[0];
    const to = samples[samples.length - 1];
    return (
        (to.position - from.position) /
        Math.max(now - windowStart, MIN_VELOCITY_TIME)
    );
};

const getRubberBand = (distance: number) =>
    RUBBER_BAND_LIMIT *
    (1 - 1 / ((distance * RUBBER_BAND_STIFFNESS) / RUBBER_BAND_LIMIT + 1));

export const getDragOffset = (offset: number, max: number) => {
    if (offset < 0) {
        return -getRubberBand(-offset);
    }
    return offset > max ? max + getRubberBand(offset - max) : offset;
};

const getNearest = (offsets: number[], target: number) =>
    offsets.reduce((nearest, offset) =>
        Math.abs(offset - target) < Math.abs(nearest - target)
            ? offset
            : nearest
    );

export const getReleaseOffset = ({
    offset,
    startOffset,
    velocity,
    size,
    restOffsets,
    closeDistance,
    canClose,
}: ReleaseParams): number | null => {
    const first = restOffsets[0];
    const last = restOffsets[restOffsets.length - 1];
    const isFlick =
        Math.abs(velocity) >= FLICK_VELOCITY &&
        Math.abs(offset - startOffset) >= FLICK_DISTANCE;

    if (!isFlick) {
        return canClose && offset - last > closeDistance
            ? null
            : getNearest(restOffsets, offset);
    }

    const projected = offset + velocity * FLICK_PROJECTION;

    if (velocity < 0) {
        const larger = restOffsets.filter((rest) => rest < offset);
        return larger.length ? getNearest(larger, projected) : first;
    }

    const smaller = restOffsets.filter((rest) => rest > offset);
    if (!canClose) {
        return smaller.length ? getNearest(smaller, projected) : last;
    }
    const target = getNearest(
        [...smaller, Math.max(size, last + 1)],
        projected
    );
    return smaller.includes(target) ? target : null;
};

export const getSpringOffsets = (
    from: number,
    to: number,
    velocity: number
): number[] => {
    const distance = from - to;
    const slope = velocity + SPRING_FREQUENCY * distance;
    const offsets = [from];

    for (let frame = 1; frame < SPRING_MAX_FRAMES; frame += 1) {
        const time = frame * SPRING_FRAME_TIME;
        const displacement =
            (distance + slope * time) * Math.exp(-SPRING_FREQUENCY * time);
        offsets.push(to + displacement);
        if (frame > 6 && Math.abs(displacement) < 0.4) {
            break;
        }
    }

    offsets.push(to);
    return offsets;
};

export const canScroll = (
    element: HTMLElement,
    axis: SwipeAxis,
    direction: SwipeDirection
) => {
    const isX = axis === 'x';
    const styles = window.getComputedStyle(element);
    const overflow = isX ? styles.overflowX : styles.overflowY;
    if (overflow !== 'auto' && overflow !== 'scroll') {
        return false;
    }
    const range = isX
        ? element.scrollWidth - element.clientWidth
        : element.scrollHeight - element.clientHeight;
    const position =
        isX && styles.direction === 'rtl'
            ? element.scrollLeft + range
            : element[isX ? 'scrollLeft' : 'scrollTop'];
    return direction > 0 ? position >= 1 : position <= range - 1;
};

export const isScrollerInTheWay = (
    target: HTMLElement,
    root: HTMLElement,
    axis: SwipeAxis,
    direction: SwipeDirection,
    canSkipScroller?: UseSwipeParams['canSkipScroller']
) => {
    let element: HTMLElement | null = target;
    while (element && root.contains(element)) {
        if (
            canScroll(element, axis, direction) &&
            !canSkipScroller?.(element, direction)
        ) {
            return true;
        }
        element = element.parentElement;
    }
    return false;
};

const isTextSelectable = (element: HTMLElement) => {
    const { userSelect, webkitUserSelect } = window.getComputedStyle(element);
    return (userSelect || webkitUserSelect) !== 'none';
};

const isOnText = (element: HTMLElement, { x, y }: SwipePoint) =>
    Array.from(element.childNodes)
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .some((node) => {
            const range = document.createRange();
            range.selectNodeContents(node);
            return Array.from(range.getClientRects?.() ?? []).some(
                (rect) =>
                    x >= rect.left &&
                    x <= rect.right &&
                    y >= rect.top &&
                    y <= rect.bottom
            );
        });

const isOnScrollbar = (element: HTMLElement, { x, y }: SwipePoint) => {
    if (!element.clientWidth || !element.clientHeight) {
        return false;
    }
    const rect = element.getBoundingClientRect();
    const left = x - rect.left - element.clientLeft;
    const top = y - rect.top - element.clientTop;
    return (
        (element.offsetWidth - element.clientWidth > 4 &&
            (left < 0 || left > element.clientWidth)) ||
        (element.offsetHeight - element.clientHeight > 4 &&
            (top < 0 || top > element.clientHeight))
    );
};

export const isDragBlocked = (target: HTMLElement, root: HTMLElement) => {
    const blocked = target.closest(NO_DRAG_SELECTOR);
    return !!blocked && blocked !== root && root.contains(blocked);
};

export const isTextDrag = (target: HTMLElement, point: SwipePoint) =>
    isOnScrollbar(target, point) ||
    (isTextSelectable(target) && isOnText(target, point));

export const hasSelectedText = (target: HTMLElement, root: HTMLElement) => {
    const selection = window.getSelection();
    return (
        !!selection &&
        !selection.isCollapsed &&
        root.contains(selection.anchorNode) &&
        isTextSelectable(target)
    );
};
