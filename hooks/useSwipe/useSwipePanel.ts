import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { MOTION_EASINGS, MOTION_TRANSITIONS } from '../../ui/foundations';
import {
    BACKDROP_SETTLE_TIME,
    EXIT_EASE_SLOPE,
    MAX_EXIT_DURATION,
    MIN_EXIT_DURATION,
    SPRING_FRAME_TIME,
} from './constants';
import { SwipePanelExit, UseSwipePanelParams } from './types';
import useSwipe from './useSwipe';
import {
    clamp,
    getDragOffset,
    getReleaseOffset,
    getSpringOffsets,
    toPixels,
} from './utils';

export const useIsomorphicLayoutEffect =
    typeof window === 'undefined' ? useEffect : useLayoutEffect;

const SINGLE_REST_OFFSET = () => [0];

const prefersReducedMotion = () =>
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

const useSwipePanel = (params: UseSwipePanelParams) => {
    const {
        panelRef,
        surfaceRef,
        backdropRef,
        side,
        isOpen,
        isEnabled,
        canClose = true,
        closeThreshold,
        restIndex = 0,
        restKey,
        getRestOffsets = SINGLE_REST_OFFSET,
        canSkipScroller,
        onRestChange,
        onSettle,
        onClose,
    } = params;

    const axis = side === 'left' || side === 'right' ? 'x' : 'y';
    const sign = side === 'left' || side === 'top' ? -1 : 1;

    const [releaseCount, setReleaseCount] = useState(0);
    const lastPanel = useRef<HTMLElement | null>(null);
    const animation = useRef<Animation | null>(null);
    const backdropColor = useRef('');
    const offset = useRef(0);
    const startOffset = useRef(0);
    const releaseVelocity = useRef(0);
    const isSwiping = useRef(false);
    const isSwipedAway = useRef(false);

    const getSize = () => {
        const panel = panelRef.current;
        return (axis === 'x' ? panel?.offsetWidth : panel?.offsetHeight) || 0;
    };

    const getTranslate = (value: number) =>
        axis === 'x' ? `${sign * value}px 0px` : `0px ${sign * value}px`;

    const getOffset = () => {
        if (!animation.current || !panelRef.current) {
            return offset.current;
        }
        const [x = '0', y = '0'] = window
            .getComputedStyle(panelRef.current)
            .translate.split(' ');
        return sign * (parseFloat(axis === 'x' ? x : y) || 0);
    };

    const place = (value: number) => {
        animation.current?.cancel();
        animation.current = null;
        offset.current = value;
        panelRef.current.style.translate = value ? getTranslate(value) : '';
    };

    const fadeBackdrop = (value: number, isAnimated: boolean) => {
        const backdrop = backdropRef.current;
        if (!backdrop) {
            return;
        }
        const last = getRestOffsets(getSize()).slice(-1)[0];
        const opacity =
            1 - clamp((value - last) / Math.max(getSize() - last, 1), 0, 1);
        if (opacity === 1 && !backdrop.style.backgroundColor) {
            return;
        }
        const color = `${backdropColor.current} ${opacity * 100}%`;
        backdrop.style.transition = isAnimated
            ? `background-color ${BACKDROP_SETTLE_TIME}ms ease-out`
            : 'none';
        backdrop.style.backgroundColor =
            opacity < 1 ? `color-mix(in srgb, ${color}, transparent)` : '';
    };

    const settle = (target: number, isAnimated: boolean) => {
        const panel = panelRef.current;
        const from = getOffset();
        place(target);

        if (
            !isAnimated ||
            from === target ||
            !panel.animate ||
            prefersReducedMotion()
        ) {
            onSettle?.(target);
            return;
        }

        const frames = getSpringOffsets(from, target, releaseVelocity.current);
        const next = panel.animate(
            frames.map((value) => ({ translate: getTranslate(value) })),
            { duration: (frames.length - 1) * SPRING_FRAME_TIME }
        );
        next.onfinish = () => {
            if (animation.current === next) {
                animation.current = null;
                onSettle?.(target);
            }
        };
        animation.current = next;
    };

    const getRestOffset = () => getRestOffsets(getSize())[restIndex] ?? 0;

    useSwipe({
        ref: surfaceRef,
        axis,
        isEnabled: isOpen && isEnabled,
        canSkipScroller,
        onStart: () => {
            const backdrop = backdropRef.current;
            isSwiping.current = true;
            startOffset.current = getOffset();
            place(startOffset.current);
            if (backdrop && !backdrop.style.backgroundColor) {
                backdrop.style.transition = 'none';
                backdropColor.current =
                    window.getComputedStyle(backdrop).backgroundColor;
            }
            panelRef.current.setAttribute('data-dragging', '');
        },
        onMove: (distance) => {
            const rests = getRestOffsets(getSize());
            const next = getDragOffset(
                startOffset.current + sign * distance,
                canClose ? Infinity : rests[rests.length - 1]
            );
            place(next);
            fadeBackdrop(next, false);
        },
        onEnd: ({ velocity, isCancelled }) => {
            if (!isSwiping.current) {
                return;
            }
            const size = getSize();
            const rests = getRestOffsets(size);
            const last = rests[rests.length - 1];
            const release = getReleaseOffset({
                offset: offset.current,
                startOffset: startOffset.current,
                velocity: sign * velocity,
                size,
                restOffsets: rests,
                closeDistance: toPixels(closeThreshold, size - last),
                canClose,
            });
            const target = isCancelled ? getRestOffset() : release;
            const isOverpulled =
                offset.current < 0 || (!canClose && offset.current > last);

            isSwiping.current = false;
            panelRef.current.removeAttribute('data-dragging');
            releaseVelocity.current = isOverpulled ? 0 : sign * velocity;

            if (target === null) {
                isSwipedAway.current = true;
                onClose();
            } else if (rests.indexOf(target) !== restIndex) {
                onRestChange?.(rests.indexOf(target));
            }
            setReleaseCount((count) => count + 1);
        },
    });

    useIsomorphicLayoutEffect(() => {
        const panel = panelRef.current;
        if (!panel) {
            return;
        }
        if (!isOpen) {
            place(getOffset());
            isSwiping.current = false;
            panel.removeAttribute('data-dragging');
            return;
        }
        if (isSwiping.current) {
            return;
        }
        const isNew = lastPanel.current !== panel;
        lastPanel.current = panel;
        const target = getRestOffset();
        settle(target, !isNew);
        fadeBackdrop(target, !isNew);
        releaseVelocity.current = 0;
        isSwipedAway.current = false;
    }, [isOpen, restIndex, restKey, releaseCount]);

    useEffect(() => {
        if (!isOpen || !restKey) {
            return undefined;
        }
        const handleResize = () => {
            if (!isSwiping.current && panelRef.current) {
                settle(getRestOffset(), false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isOpen, restIndex, restKey]);

    const getExit = (
        defaultTransition: SwipePanelExit['transition'] = MOTION_TRANSITIONS.drawerExit
    ): SwipePanelExit => {
        const size = getSize();
        const progress = size ? getOffset() / size : 0;
        if (!isSwipedAway.current) {
            return { progress, transition: defaultTransition };
        }
        const speed = Math.max(releaseVelocity.current, 0.01) * 1000;
        const duration = (EXIT_EASE_SLOPE * size * (1 - progress)) / speed;
        return {
            progress,
            transition: {
                ease: MOTION_EASINGS.drawer,
                duration: clamp(duration, MIN_EXIT_DURATION, MAX_EXIT_DURATION),
            },
        };
    };

    return { getExit };
};

export default useSwipePanel;
