import { PointerEvent } from 'react';

import { isMotionReduced } from './reducedMotion';

export const trackPointerLight = ({
    currentTarget,
    clientX,
    clientY,
}: PointerEvent<HTMLElement>) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--light-x', `${clientX - left}px`);
    currentTarget.style.setProperty('--light-y', `${clientY - top}px`);
};

const canTilt = new WeakMap<HTMLElement, boolean>();

const toTilt = (position: number, start: number, length: number) =>
    length > 0
        ? Math.max(-1, Math.min(1, ((position - start) / length) * 2 - 1))
        : 0;

export const trackPointerTilt = ({
    currentTarget,
    clientX,
    clientY,
    pointerType,
}: PointerEvent<HTMLElement>) => {
    if (!canTilt.has(currentTarget)) {
        canTilt.set(
            currentTarget,
            pointerType !== 'touch' && !isMotionReduced(currentTarget)
        );
    }
    if (!canTilt.get(currentTarget)) {
        return;
    }
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const { style } = currentTarget;
    style.setProperty('--tilt-x', toTilt(clientX, left, width).toFixed(3));
    style.setProperty('--tilt-y', toTilt(clientY, top, height).toFixed(3));
};

export const resetPointerTilt = ({
    currentTarget,
}: PointerEvent<HTMLElement>) => {
    canTilt.delete(currentTarget);
    currentTarget.style.removeProperty('--tilt-x');
    currentTarget.style.removeProperty('--tilt-y');
};
