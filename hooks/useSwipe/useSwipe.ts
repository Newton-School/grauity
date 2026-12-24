import { useEffect, useRef } from 'react';

import { START_DISTANCE } from './constants';
import { SwipePoint, SwipeSample, UseSwipeParams } from './types';
import {
    getVelocity,
    hasSelectedText,
    isDragBlocked,
    isScrollerInTheWay,
    isTextDrag,
} from './utils';

interface Gesture {
    source: 'touch' | 'pointer';
    id: number;
    target: HTMLElement;
    start: SwipePoint;
    samples: SwipeSample[];
    isSwiping: boolean;
}

const preventDefault = (event: Event) => event.preventDefault();

const stopClick = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
};

const suppressNextClick = () => {
    window.addEventListener('click', stopClick, true);
    setTimeout(() => window.removeEventListener('click', stopClick, true), 0);
};

const useSwipe = (params: UseSwipeParams) => {
    const { ref, axis, isEnabled = true } = params;
    const savedParams = useRef(params);

    useEffect(() => {
        savedParams.current = params;
    });

    useEffect(() => {
        const root = ref.current;
        if (!isEnabled || !root) {
            return undefined;
        }

        let gesture: Gesture | null = null;

        const begin = (
            source: Gesture['source'],
            id: number,
            target: HTMLElement,
            start: SwipePoint,
            time: number
        ) => {
            gesture = {
                source,
                id,
                target,
                start,
                samples: [{ time, position: 0 }],
                isSwiping: false,
            };
        };

        const track = (point: SwipePoint, event: Event) => {
            const { start, target, samples, isSwiping } = gesture;
            const x = point.x - start.x;
            const y = point.y - start.y;
            const along = axis === 'x' ? x : y;
            const across = axis === 'x' ? y : x;

            if (!isSwiping) {
                if (Math.abs(across) >= Math.abs(along)) {
                    if (Math.abs(across) > START_DISTANCE) {
                        gesture = null;
                    }
                    return;
                }
                const isTouchLost =
                    gesture.source === 'touch' &&
                    (!event.cancelable || hasSelectedText(target, root));
                const isRejected =
                    isTouchLost ||
                    isScrollerInTheWay(
                        target,
                        root,
                        axis,
                        along > 0 ? 1 : -1,
                        savedParams.current.canSkipScroller
                    );
                if (isRejected) {
                    gesture = null;
                    return;
                }
            }

            if (event.cancelable) {
                event.preventDefault();
            }

            if (!isSwiping) {
                if (Math.abs(along) < START_DISTANCE) {
                    return;
                }
                gesture.isSwiping = true;
                root.setAttribute('data-swiping', '');
                if (gesture.source === 'pointer' && event.isTrusted) {
                    root.setPointerCapture(gesture.id);
                }
                savedParams.current.onStart?.();
            }

            samples.push({ time: event.timeStamp, position: along });
            savedParams.current.onMove(along);
        };

        const end = (time: number, isCancelled: boolean) => {
            const finished = gesture;
            gesture = null;
            if (!finished?.isSwiping) {
                return;
            }
            const { samples, source } = finished;
            root.removeAttribute('data-swiping');
            if (source === 'pointer') {
                suppressNextClick();
            }
            savedParams.current.onEnd({
                distance: samples[samples.length - 1].position,
                velocity: isCancelled ? 0 : getVelocity(samples, time),
                isCancelled,
            });
        };

        const togglePointer = (
            method: 'addEventListener' | 'removeEventListener',
            handler: (event: PointerEvent) => void
        ) => {
            document[method]('pointermove', handler);
            document[method]('pointerup', handler);
            document[method]('pointercancel', handler);
            root[method]('selectstart', preventDefault);
            root[method]('dragstart', preventDefault);
        };

        const handlePointer = (event: PointerEvent) => {
            const isActive =
                gesture?.source === 'pointer' && gesture.id === event.pointerId;
            if (event.type === 'pointermove') {
                if (isActive) {
                    track({ x: event.clientX, y: event.clientY }, event);
                }
                return;
            }
            togglePointer('removeEventListener', handlePointer);
            if (isActive) {
                end(event.timeStamp, event.type === 'pointercancel');
            }
        };

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as HTMLElement;
            const point = { x: event.clientX, y: event.clientY };
            if (
                gesture ||
                event.pointerType === 'touch' ||
                event.button !== 0 ||
                event.ctrlKey ||
                event.shiftKey ||
                isDragBlocked(target, root) ||
                isTextDrag(target, point)
            ) {
                return;
            }
            window.getSelection()?.removeAllRanges();
            begin('pointer', event.pointerId, target, point, event.timeStamp);
            togglePointer('addEventListener', handlePointer);
        };

        const findTouch = (event: TouchEvent) =>
            Array.from(event.touches ?? []).find(
                (touch) => touch.identifier === gesture?.id
            );

        const handleTouchStart = (event: TouchEvent) => {
            const target = event.target as HTMLElement;
            if (gesture?.isSwiping) {
                return;
            }
            togglePointer('removeEventListener', handlePointer);
            gesture = null;
            if (event.touches.length === 1 && !isDragBlocked(target, root)) {
                const { identifier, clientX: x, clientY: y } = event.touches[0];
                begin('touch', identifier, target, { x, y }, event.timeStamp);
            }
        };

        const handleTouchMove = (event: TouchEvent) => {
            const touch = gesture?.source === 'touch' && findTouch(event);
            if (touch) {
                track({ x: touch.clientX, y: touch.clientY }, event);
            }
        };

        const handleTouchEnd = (event: TouchEvent) => {
            if (gesture?.source === 'touch' && !findTouch(event)) {
                end(event.timeStamp, event.type === 'touchcancel');
            }
        };

        root.addEventListener('pointerdown', handlePointerDown);
        root.addEventListener('touchstart', handleTouchStart, {
            passive: true,
        });
        root.addEventListener('touchmove', handleTouchMove, {
            passive: false,
        });
        root.addEventListener('touchend', handleTouchEnd);
        root.addEventListener('touchcancel', handleTouchEnd);

        return () => {
            togglePointer('removeEventListener', handlePointer);
            root.removeAttribute('data-swiping');
            if (ref.current === root) {
                end(0, true);
            }
            root.removeEventListener('pointerdown', handlePointerDown);
            root.removeEventListener('touchstart', handleTouchStart);
            root.removeEventListener('touchmove', handleTouchMove);
            root.removeEventListener('touchend', handleTouchEnd);
            root.removeEventListener('touchcancel', handleTouchEnd);
        };
    }, [ref, axis, isEnabled]);
};

export default useSwipe;
