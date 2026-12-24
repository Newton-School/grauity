import React, { useCallback, useEffect, useRef, useState } from 'react';

import { useEscapeKey } from '../../../hooks';

const DEFAULT_THRESHOLD = 3;
const TOUCH_TOLERANCE = 8;

export interface DragOffset {
    x: number;
    y: number;
}

export interface PointerDragOptions {
    threshold?: number;
    touchDelay?: number;
    onStart?: () => void;
    onMove: (offset: DragOffset, event: PointerEvent) => void;
    onEnd: (isCancelled: boolean) => void;
}

const suppressClickUntilRelease = () => {
    const stopClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
    };
    const release = () => {
        window.removeEventListener('pointerup', release, true);
        window.removeEventListener('pointercancel', release, true);
        setTimeout(() => window.removeEventListener('click', stopClick, true));
    };
    window.addEventListener('click', stopClick, true);
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
};

const startSession = (
    event: React.PointerEvent<HTMLElement>,
    options: PointerDragOptions
) => {
    const { pointerId, clientX, clientY, currentTarget } = event;
    const {
        threshold = DEFAULT_THRESHOLD,
        touchDelay = 0,
        onStart,
        onMove,
        onEnd,
    } = options;
    const isDelayed = event.pointerType === 'touch' && touchDelay > 0;
    const listeners: Record<string, (event: PointerEvent) => void> = {};
    let delayTimer: ReturnType<typeof setTimeout>;
    let isActive = false;

    const finish = (isCancelled: boolean) => {
        clearTimeout(delayTimer);
        Object.entries(listeners).forEach(([type, listener]) =>
            window.removeEventListener(type, listener, true)
        );
        if (isActive) {
            isActive = false;
            onEnd(isCancelled);
        }
    };

    const activate = () => {
        isActive = true;
        currentTarget.setPointerCapture?.(pointerId);
        suppressClickUntilRelease();
        onStart?.();
    };

    const forThisPointer = (listener: (event: PointerEvent) => void) => {
        return (nativeEvent: PointerEvent) => {
            if (nativeEvent.pointerId === pointerId) {
                listener(nativeEvent);
            }
        };
    };

    listeners.pointermove = forThisPointer((nativeEvent) => {
        const offset = {
            x: nativeEvent.clientX - clientX,
            y: nativeEvent.clientY - clientY,
        };
        const distance = Math.hypot(offset.x, offset.y);
        if (!isActive && isDelayed) {
            if (distance > TOUCH_TOLERANCE) {
                finish(true);
            }
            return;
        }
        if (!isActive && distance < threshold) {
            return;
        }
        if (!isActive) {
            activate();
        }
        onMove(offset, nativeEvent);
    });
    listeners.pointerup = forThisPointer(() => finish(false));
    listeners.pointercancel = forThisPointer(() => finish(true));

    Object.entries(listeners).forEach(([type, listener]) =>
        window.addEventListener(type, listener, true)
    );
    if (isDelayed) {
        delayTimer = setTimeout(activate, touchDelay);
    }

    return () => finish(true);
};

const usePointerDrag = () => {
    const [isDragging, setIsDragging] = useState(false);
    const cancelRef = useRef<(() => void) | null>(null);

    const cancel = useCallback(() => cancelRef.current?.(), []);

    const start = useCallback(
        (
            event: React.PointerEvent<HTMLElement>,
            options: PointerDragOptions
        ) => {
            if (event.button !== 0 || event.isPrimary === false) {
                return;
            }
            cancel();
            cancelRef.current = startSession(event, {
                ...options,
                onStart: () => {
                    setIsDragging(true);
                    options.onStart?.();
                },
                onEnd: (isCancelled) => {
                    setIsDragging(false);
                    options.onEnd(isCancelled);
                },
            });
        },
        [cancel]
    );

    useEscapeKey(isDragging, cancel);
    useEffect(() => cancel, [cancel]);

    return { isDragging, start, cancel };
};

export default usePointerDrag;
