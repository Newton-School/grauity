import { DEFAULT_MAX_SIZE, DEFAULT_MIN_SIZE } from './constants';
import { PanelLimits, SplitterPanelProps } from './types';

const EPSILON = 0.005;
const MAX_ATTEMPTS = 4;

interface Change {
    sizes: Map<number, number>;
    total: number;
}

export const round = (value: number) => Math.round(value * 100) / 100;

export const isSameSize = (first: number, second: number) =>
    Math.abs(first - second) < EPSILON;

export const getLimits = ({
    minSize = DEFAULT_MIN_SIZE,
    maxSize = DEFAULT_MAX_SIZE,
    isCollapsible = false,
    collapsedSize = 0,
}: SplitterPanelProps): PanelLimits => ({
    min: minSize,
    max: Math.max(minSize, maxSize),
    collapsed: isCollapsible ? Math.min(collapsedSize, minSize) : null,
});

export const isPanelCollapsed = (size: number, limits: PanelLimits) =>
    limits.collapsed !== null &&
    limits.collapsed < limits.min &&
    size <= limits.collapsed + EPSILON;

export const getInitialSizes = (panels: SplitterPanelProps[]): number[] => {
    const given = panels.map(({ defaultSize }) => defaultSize);
    const missing = given.filter((size) => size === undefined).length;
    const used = given.reduce<number>((sum, size) => sum + (size ?? 0), 0);
    const share = missing ? Math.max(100 - used, 0) / missing : 0;
    const filled = given.map((size) => size ?? share);
    const total = filled.reduce((sum, size) => sum + size, 0) || 1;
    const sizes = filled.map((size) => round((size / total) * 100));
    const rest = 100 - sizes.reduce((sum, size) => sum + size, 0);

    return sizes.map((size, index) =>
        index === sizes.length - 1 ? round(size + rest) : size
    );
};

const applyInOrder = (
    order: number[],
    amount: number,
    getStep: (
        panel: number,
        remaining: number,
        isAdjacent: boolean
    ) => { size: number; change: number; isBlocking?: boolean }
): Change => {
    const sizes = new Map<number, number>();
    let remaining = amount;
    let total = 0;
    order.forEach((panel, position) => {
        const step = getStep(panel, remaining, position === 0);
        sizes.set(panel, step.size);
        total += step.change;
        remaining = step.isBlocking ? 0 : Math.max(remaining - step.change, 0);
    });
    return { sizes, total };
};

const shrink = (
    sizes: number[],
    limits: PanelLimits[],
    order: number[],
    amount: number,
    canSnap: boolean
) =>
    applyInOrder(order, amount, (panel, remaining, isAdjacent) => {
        const size = sizes[panel];
        const { min, collapsed } = limits[panel];
        const wanted = size - remaining;
        const canCollapse = canSnap && isAdjacent && collapsed !== null;
        const next =
            canCollapse && wanted < (min + collapsed) / 2
                ? Math.min(size, collapsed)
                : Math.max(wanted, Math.min(size, min));

        return {
            size: next,
            change: size - next,
            isBlocking: canCollapse && !isPanelCollapsed(next, limits[panel]),
        };
    });

const grow = (
    sizes: number[],
    limits: PanelLimits[],
    order: number[],
    amount: number,
    canSnap: boolean
) =>
    applyInOrder(order, amount, (panel, remaining, isAdjacent) => {
        const size = sizes[panel];
        const { min, max, collapsed } = limits[panel];
        const wanted = size + remaining;

        if (isPanelCollapsed(size, limits[panel])) {
            const canExpand =
                canSnap && isAdjacent && wanted >= (min + collapsed) / 2;
            const next = canExpand
                ? Math.min(Math.max(wanted, min), max)
                : size;
            return {
                size: next,
                change: next - size,
                isBlocking: canSnap && isAdjacent && !canExpand,
            };
        }
        const next = Math.max(Math.min(wanted, max), size);
        return { size: next, change: next - size };
    });

export const resizePanels = (
    sizes: number[],
    limits: PanelLimits[],
    handleIndex: number,
    delta: number,
    canSnap = true
): number[] => {
    const before = sizes.map((_size, index) => handleIndex - index);
    const after = sizes.map((_size, index) => handleIndex + 1 + index);
    const isPanel = (index: number) => index >= 0 && index < sizes.length;
    const growing = (delta > 0 ? before : after).filter(isPanel);
    const shrinking = (delta > 0 ? after : before).filter(isPanel);

    const attempt = (isSnapping: boolean) => {
        let amount = Math.abs(delta);
        for (let count = 0; count < MAX_ATTEMPTS; count += 1) {
            const grown = grow(sizes, limits, growing, amount, isSnapping);
            const shrunk = shrink(
                sizes,
                limits,
                shrinking,
                grown.total,
                isSnapping
            );
            if (isSameSize(grown.total, shrunk.total)) {
                return sizes.map((size, index) =>
                    round(
                        grown.sizes.get(index) ??
                            shrunk.sizes.get(index) ??
                            size
                    )
                );
            }
            amount = shrunk.total;
        }
        return null;
    };

    return (canSnap && attempt(true)) || attempt(false) || sizes;
};

export const hasSameSizes = (first: number[], second: number[]) =>
    first.length === second.length &&
    first.every((size, index) => isSameSize(size, second[index]));
