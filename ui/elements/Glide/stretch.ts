import { isMotionReduced } from '../../foundations';

type Inset = [number, number, number, number];

const DURATION = 400;
const LEADING = 0.86;
const TRAILING = 0.22;
const MIDDLE = 0.55;

const EASE_OUT = 'cubic-bezier(0.3, 0, 0.6, 1)';
const EASE_SETTLE = 'cubic-bezier(0.2, 0.9, 0.3, 1.12)';

const running = new WeakMap<HTMLElement, Animation>();

const play = (
    element: HTMLElement,
    frames: Parameters<HTMLElement['animate']>[0]
) => {
    running.get(element)?.cancel();
    const animation = element.animate(frames, { duration: DURATION });
    running.set(element, animation);
    animation.onfinish = () => running.delete(element);
};

const canStretch = (element: HTMLElement) =>
    typeof element.animate === 'function' && !isMotionReduced(element);

export const getStretch = (from: Inset, to: Inset) =>
    from.map((value, side) => {
        const share = to[side] < value ? LEADING : TRAILING;
        return value + (to[side] - value) * share;
    }) as Inset;

export const parseInset = (clipPath: string): Inset | null => {
    const sides = /^inset\(([^)]*?)(?: round|\))/
        .exec(clipPath)?.[1]
        .trim()
        .split(/\s+/)
        .map(parseFloat);
    if (!sides?.length || sides.some(Number.isNaN)) {
        return null;
    }
    const [top, right = top, bottom = top, left = right] = sides;
    return [top, right, bottom, left];
};

export const stretchInset = (
    element: HTMLElement,
    from: Inset,
    to: Inset,
    toClipPath: (inset: Inset) => string
) => {
    if (!canStretch(element)) {
        return;
    }
    const start =
        (running.has(element) &&
            parseInset(getComputedStyle(element).clipPath)) ||
        from;
    play(element, [
        { clipPath: toClipPath(start), easing: EASE_OUT },
        {
            clipPath: toClipPath(getStretch(start, to)),
            offset: 0.4,
            easing: EASE_SETTLE,
        },
        { clipPath: toClipPath(to) },
    ]);
};

export const stretchAcross = (
    element: HTMLElement,
    fromIndex: number,
    toIndex: number
) => {
    if (fromIndex === toIndex || !canStretch(element)) {
        return;
    }
    const middle = fromIndex + (toIndex - fromIndex) * MIDDLE;
    play(element, [
        { transform: `translateX(${fromIndex * 100}%)`, easing: EASE_OUT },
        {
            transform: `translateX(${middle * 100}%) scale(1.28, 0.88)`,
            offset: 0.4,
            easing: EASE_SETTLE,
        },
        { transform: `translateX(${toIndex * 100}%)` },
    ]);
};
