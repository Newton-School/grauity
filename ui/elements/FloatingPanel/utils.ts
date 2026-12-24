import { clamp } from '../../../hooks/useSwipe';
import {
    FloatingPanelPlacement,
    FloatingPanelPosition,
    FloatingPanelRect,
    FloatingPanelSize,
    FloatingPanelSnap,
    ResizeDirection,
} from './types';

export interface PanelArea {
    bounds: FloatingPanelSize;
    padding: number;
    min: FloatingPanelSize;
    max: FloatingPanelSize;
}

export const getBounds = (boundary: Element | null): FloatingPanelSize => {
    if (boundary) {
        return { width: boundary.clientWidth, height: boundary.clientHeight };
    }
    return {
        width: document.documentElement.clientWidth || window.innerWidth,
        height: window.innerHeight,
    };
};

export const isSameSize = (
    first: FloatingPanelSize | null,
    second: FloatingPanelSize
) => first?.width === second.width && first.height === second.height;

export const fitSize = (
    size: FloatingPanelSize,
    { bounds, padding, min, max }: PanelArea
): FloatingPanelSize => ({
    width: Math.round(
        Math.min(
            clamp(size.width, min.width, max.width),
            Math.max(bounds.width - padding * 2, 0)
        )
    ),
    height: Math.round(
        Math.min(
            clamp(size.height, min.height, max.height),
            Math.max(bounds.height - padding * 2, 0)
        )
    ),
});

export const fitPosition = (
    position: FloatingPanelPosition,
    size: FloatingPanelSize,
    { bounds, padding }: PanelArea
): FloatingPanelPosition => ({
    x: Math.round(
        clamp(position.x, padding, bounds.width - size.width - padding)
    ),
    y: Math.round(
        clamp(position.y, padding, bounds.height - size.height - padding)
    ),
});

export const getPlacementPosition = (
    placement: FloatingPanelPlacement,
    size: FloatingPanelSize,
    area: PanelArea
): FloatingPanelPosition => {
    const { bounds } = area;
    const right = bounds.width - size.width;
    const bottom = bounds.height - size.height;
    const position = {
        x: placement.endsWith('right') ? right : 0,
        y: placement.startsWith('bottom') ? bottom : 0,
    };
    return fitPosition(
        placement === 'center' ? { x: right / 2, y: bottom / 2 } : position,
        size,
        area
    );
};

const resizeAxis = (
    start: number,
    length: number,
    offset: number,
    side: -1 | 0 | 1,
    limits: { min: number; max: number; edge: number; padding: number }
) => {
    if (side === 0) {
        return { start, length };
    }
    const end = start + length;
    const room =
        side === 1
            ? limits.edge - limits.padding - start
            : end - limits.padding;
    const next = Math.round(
        Math.min(clamp(length + offset * side, limits.min, limits.max), room)
    );
    return { start: side === 1 ? start : end - next, length: next };
};

const getSide = (
    direction: ResizeDirection,
    back: string,
    forward: string
): -1 | 0 | 1 => {
    if (direction.includes(forward)) {
        return 1;
    }
    return direction.includes(back) ? -1 : 0;
};

export const resizeRect = (
    rect: FloatingPanelRect,
    direction: ResizeDirection,
    offset: FloatingPanelPosition,
    { bounds, padding, min, max }: PanelArea
): FloatingPanelRect => {
    const horizontal = resizeAxis(
        rect.x,
        rect.width,
        offset.x,
        getSide(direction, 'left', 'right'),
        { min: min.width, max: max.width, edge: bounds.width, padding }
    );
    const vertical = resizeAxis(
        rect.y,
        rect.height,
        offset.y,
        getSide(direction, 'top', 'bottom'),
        { min: min.height, max: max.height, edge: bounds.height, padding }
    );
    return {
        x: horizontal.start,
        y: vertical.start,
        width: horizontal.length,
        height: vertical.length,
    };
};

export const getArrowOffset = (
    key: string,
    amount: number
): FloatingPanelPosition | null => {
    const offsets: Record<string, FloatingPanelPosition> = {
        ArrowUp: { x: 0, y: -amount },
        ArrowDown: { x: 0, y: amount },
        ArrowLeft: { x: -amount, y: 0 },
        ArrowRight: { x: amount, y: 0 },
    };
    return offsets[key] ?? null;
};

export interface DragSample extends FloatingPanelPosition {
    time: number;
}

const SAMPLE_WINDOW = 100;
const MIN_SAMPLE_TIME = 12;
const THROW_TIME = 220;
const MIN_SPEED = 0.35;

export const addSample = (samples: DragSample[], sample: DragSample) => {
    samples.push(sample);
    while (
        samples.length > 2 &&
        sample.time - samples[0].time > SAMPLE_WINDOW
    ) {
        samples.shift();
    }
};

export const getVelocity = (samples: DragSample[]): FloatingPanelPosition => {
    const last = samples[samples.length - 1];
    const first = samples.find(({ time }) => last.time - time <= SAMPLE_WINDOW);
    const elapsed = last && first ? last.time - first.time : 0;
    if (elapsed < MIN_SAMPLE_TIME) {
        return { x: 0, y: 0 };
    }
    const velocity = {
        x: (last.x - first.x) / elapsed,
        y: (last.y - first.y) / elapsed,
    };
    return Math.hypot(velocity.x, velocity.y) < MIN_SPEED
        ? { x: 0, y: 0 }
        : velocity;
};

const getNearestSide = (position: number, length: number, limit: number) =>
    position + length / 2 < limit / 2 ? 0 : limit - length;

export const getRestingPosition = (
    position: FloatingPanelPosition,
    velocity: FloatingPanelPosition,
    size: FloatingPanelSize,
    area: PanelArea,
    snapTo: FloatingPanelSnap
): FloatingPanelPosition => {
    const thrown = {
        x: position.x + velocity.x * THROW_TIME,
        y: position.y + velocity.y * THROW_TIME,
    };
    if (snapTo === 'none') {
        return fitPosition(thrown, size, area);
    }
    return fitPosition(
        {
            x: getNearestSide(thrown.x, size.width, area.bounds.width),
            y:
                snapTo === 'corners'
                    ? getNearestSide(thrown.y, size.height, area.bounds.height)
                    : thrown.y,
        },
        size,
        area
    );
};
