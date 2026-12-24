import React, { useEffect, useRef, useState } from 'react';

import {
    clamp,
    useIsomorphicLayoutEffect,
    useSwipe,
} from '../../../hooks/useSwipe';
import { RESIZE_LARGE_STEP, RESIZE_STEP } from './constants';
import { UseDrawerResizeParams } from './types';

const useDrawerResize = ({
    panelRef,
    isEnabled,
    position,
    width,
    minWidth,
    maxWidth,
    onWidthChange,
}: UseDrawerResizeParams) => {
    const separatorRef = useRef<HTMLDivElement>(null);
    const baseWidth = useRef(0);
    const startWidth = useRef(0);
    const currentWidth = useRef(0);
    const [resizedWidth, setResizedWidth] = useState<number>();
    const [bounds, setBounds] = useState({ now: 0, max: 0 });

    const sign = position === 'right' ? -1 : 1;

    const getMax = () =>
        Math.max(Math.min(maxWidth, window.innerWidth), minWidth);

    const resize = (next: number) => {
        const rounded = Math.round(clamp(next, minWidth, getMax()));
        if (rounded !== currentWidth.current) {
            currentWidth.current = rounded;
            setResizedWidth(rounded);
            onWidthChange?.(rounded);
        }
    };

    const toggle = () => {
        const max = getMax();
        if (currentWidth.current < max) {
            resize(max);
        } else {
            resize(baseWidth.current < max ? baseWidth.current : minWidth);
        }
    };

    useSwipe({
        ref: separatorRef,
        axis: 'x',
        isEnabled,
        onStart: () => {
            startWidth.current = currentWidth.current;
        },
        onMove: (distance) => resize(startWidth.current + sign * distance),
        onEnd: ({ isCancelled }) => {
            if (isCancelled) {
                resize(startWidth.current);
            }
        },
    });

    useIsomorphicLayoutEffect(() => {
        if (!isEnabled) {
            return undefined;
        }
        const measure = () => {
            const now = panelRef.current?.offsetWidth ?? 0;
            currentWidth.current = now;
            if (resizedWidth === undefined) {
                baseWidth.current = now;
            }
            setBounds({ now, max: getMax() });
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [isEnabled, resizedWidth, width, minWidth, maxWidth]);

    useEffect(() => {
        if (width !== `${currentWidth.current}px`) {
            setResizedWidth(undefined);
        }
    }, [width]);

    const handleKeyDown = (event: React.KeyboardEvent) => {
        const step = event.shiftKey ? RESIZE_LARGE_STEP : RESIZE_STEP;
        const now = currentWidth.current;
        const keys: Record<string, () => void> = {
            ArrowLeft: () => resize(now - sign * step),
            ArrowRight: () => resize(now + sign * step),
            Home: () => resize(minWidth),
            End: () => resize(getMax()),
            Enter: toggle,
            ' ': toggle,
        };
        if (keys[event.key]) {
            event.preventDefault();
            keys[event.key]();
        }
    };

    return {
        resizedWidth,
        separatorProps: {
            ref: separatorRef,
            role: 'separator',
            tabIndex: 0,
            'aria-orientation': 'vertical' as const,
            'aria-valuenow': bounds.now,
            'aria-valuemin': minWidth,
            'aria-valuemax': bounds.max,
            'aria-valuetext': `${bounds.now}px`,
            onClick: toggle,
            onKeyDown: handleKeyDown,
        },
    };
};

export default useDrawerResize;
