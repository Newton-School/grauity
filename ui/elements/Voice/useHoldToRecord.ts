import React, { useRef, useState } from 'react';

import { CANCEL_DISTANCE, HOLD_THRESHOLD, LOCK_DISTANCE } from './constants';

interface UseHoldToRecordOptions {
    isEnabled: boolean;
    onStart: () => void;
    onRelease: () => void;
    onCancel: () => void;
    onInterrupt: () => void;
}

const NO_DRAG = { x: 0, y: 0 };

const useHold = ({
    isEnabled,
    onStart,
    onRelease,
    onCancel,
    onInterrupt,
}: UseHoldToRecordOptions) => {
    const start = useRef<{ x: number; y: number; at: number } | null>(null);
    const [isHeld, setIsHeld] = useState(false);
    const [drag, setDrag] = useState(NO_DRAG);

    const end = () => {
        start.current = null;
        setIsHeld(false);
        setDrag(NO_DRAG);
    };

    const handlePointerDown = (
        event: React.PointerEvent<HTMLButtonElement>
    ) => {
        if (!isEnabled || event.button > 0) {
            return false;
        }
        event.currentTarget.setPointerCapture?.(event.pointerId);
        start.current = {
            x: event.clientX,
            y: event.clientY,
            at: performance.now(),
        };
        setIsHeld(true);
        onStart();
        return true;
    };

    const getDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
        const x = Math.min(0, event.clientX - start.current.x);
        const y = Math.min(0, event.clientY - start.current.y);
        return -x > -y ? { x, y: 0 } : { x: 0, y };
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLButtonElement>
    ) => {
        if (!start.current) {
            return;
        }
        if (start.current.y - event.clientY >= LOCK_DISTANCE) {
            end();
            return;
        }
        setDrag(getDrag(event));
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
        if (!start.current) {
            return;
        }
        const isTap = performance.now() - start.current.at < HOLD_THRESHOLD;
        const isCancelled = -getDrag(event).x >= CANCEL_DISTANCE;
        end();
        if (isCancelled) {
            onCancel();
        } else if (!isTap) {
            onRelease();
        }
    };

    const handlePointerCancel = () => {
        if (start.current) {
            end();
            onInterrupt();
        }
    };

    const handleContextMenu = (event: React.MouseEvent) => {
        if (start.current) {
            event.preventDefault();
        }
    };

    return {
        isHeld,
        drag,
        willCancel: -drag.x >= CANCEL_DISTANCE,
        willLock: -drag.y >= LOCK_DISTANCE / 2,
        holdProps: {
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onPointerUp: handlePointerUp,
            onPointerCancel: handlePointerCancel,
            onContextMenu: handleContextMenu,
        },
    };
};

export default useHold;
