import React, { useEffect, useRef, useState } from 'react';

import { useEscapeKey } from '../../../hooks';
import { clamp } from '../../../hooks/useSwipe';
import { LIFT_GROWTH, MAX_LIFT_SCALE, TOUCH_LIFT_DELAY } from './constants';
import { SortableSnapshot } from './SnapshotBoundary';
import { SortableListId, SortableSlot } from './types';
import usePointerDrag from './usePointerDrag';
import {
    dampen,
    getNeighbourShift,
    getScrollParent,
    getScrollSpeed,
    getSlotOffset,
    getTargetIndex,
    getVisibleRange,
} from './utils';

const LEAN_RESET_DELAY = 60;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

type SortableEvent = 'lifted' | 'moved' | 'dropped' | 'cancelled';

interface UseSortableProps {
    ids: SortableListId[];
    isVertical: boolean;
    hasTouchDelay: boolean;
    onMove: (from: number, to: number) => void;
    onAnnounce: (event: SortableEvent, index: number, position: number) => void;
}

interface Lift {
    id: SortableListId;
    from: number;
    to: number;
    slots: SortableSlot[];
    isPointer: boolean;
    origin: number;
    pointerStart: number;
    pointer: number;
    scroller: Element;
}

const useSortable = ({
    ids,
    isVertical,
    hasTouchDelay,
    onMove,
    onAnnounce,
}: UseSortableProps) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const wellRef = useRef<HTMLDivElement>(null);
    const nodes = useRef(new Map<SortableListId, HTMLElement>());
    const liftRef = useRef<Lift | null>(null);
    const leadId = useRef<SortableListId | null>(null);
    const leanTimer = useRef<ReturnType<typeof setTimeout>>();
    const latest = useRef({ ids, onMove, onAnnounce });
    latest.current = { ids, onMove, onAnnounce };
    const [activeId, setActiveId] = useState<SortableListId | null>(null);
    const pointerDrag = usePointerDrag();

    const translate = (offset: number) =>
        isVertical
            ? `translate3d(0, ${offset}px, 0)`
            : `translate3d(${offset}px, 0, 0)`;

    const getOrigin = () => {
        const { top, left } = trackRef.current.getBoundingClientRect();
        return isVertical ? top : left;
    };

    const getNode = (index: number) =>
        nodes.current.get(latest.current.ids[index]);

    const capture = () => {
        const origin = trackRef.current.getBoundingClientRect();
        const snapshot: SortableSnapshot = new Map();
        nodes.current.forEach((node, id) => {
            const { top, left } = node.getBoundingClientRect();
            snapshot.set(id, { x: left - origin.left, y: top - origin.top });
        });
        return snapshot;
    };

    const rest = () =>
        nodes.current.forEach((node) => {
            node.style.setProperty('transition', 'none');
            node.style.removeProperty('transform');
        });

    const arrange = (lift: Lift) => {
        lift.slots.forEach((_slot, index) => {
            if (index !== lift.from) {
                const shift = getNeighbourShift(
                    lift.slots,
                    lift.from,
                    lift.to,
                    index
                );
                getNode(index)?.style.setProperty(
                    'transform',
                    translate(shift)
                );
            }
        });
        wellRef.current?.style.setProperty(
            'transform',
            translate(getSlotOffset(lift.slots, lift.from, lift.to))
        );
    };

    const placeWell = (node: HTMLElement) => {
        const track = trackRef.current.getBoundingClientRect();
        const rect = node.getBoundingClientRect();
        Object.assign(wellRef.current.style, {
            top: `${rect.top - track.top}px`,
            left: `${rect.left - track.left}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
            transform: 'none',
        });
    };

    const lift = (id: SortableListId, pointerStart: number | null) => {
        const from = latest.current.ids.indexOf(id);
        const node = nodes.current.get(id);
        if (!node || from === -1) {
            return;
        }
        rest();
        const origin = getOrigin();
        const slots = latest.current.ids.map((itemId) => {
            const rect = nodes.current.get(itemId).getBoundingClientRect();
            const start = (isVertical ? rect.top : rect.left) - origin;
            const size = isVertical ? rect.height : rect.width;
            return { start, size, end: start + size };
        });
        const { width, height } = node.getBoundingClientRect();
        const isPointer = pointerStart !== null;
        node.style.setProperty(
            '--sortable-lift-scale',
            String(
                Math.min(
                    1 + LIFT_GROWTH / Math.max(width, height, 1),
                    MAX_LIFT_SCALE
                )
            )
        );
        placeWell(node);
        nodes.current.forEach((element, itemId) => {
            if (!isPointer || itemId !== id) {
                element.style.removeProperty('transition');
            }
        });
        liftRef.current = {
            id,
            from,
            to: from,
            slots,
            isPointer,
            origin,
            pointerStart,
            pointer: pointerStart,
            scroller: getScrollParent(trackRef.current, isVertical),
        };
        leadId.current = id;
        setActiveId(id);
        latest.current.onAnnounce('lifted', from, from);
    };

    const follow = () => {
        const { current } = liftRef;
        if (!current?.isPointer) {
            return;
        }
        const { slots, from, origin, pointer, pointerStart } = current;
        const offset = pointer - getOrigin() - (pointerStart - origin);
        const min = slots[0].start - slots[from].start;
        const max = slots[slots.length - 1].end - slots[from].end;
        const to = getTargetIndex(slots, from, clamp(offset, min, max));

        getNode(from)?.style.setProperty(
            'transform',
            translate(dampen(offset, min, max))
        );
        if (to !== current.to) {
            current.to = to;
            arrange(current);
            latest.current.onAnnounce('moved', from, to);
        }
    };

    const scrollNearEdge = (elapsed: number) => {
        const { scroller, slots, pointer } = liftRef.current;
        const range = getVisibleRange(scroller, isVertical);
        const origin = getOrigin();
        const listStart = origin + slots[0].start;
        const listEnd = origin + slots[slots.length - 1].end;
        const step = clamp(
            getScrollSpeed(pointer, range) * elapsed,
            Math.min(listStart - range.start - LIFT_GROWTH, 0),
            Math.max(listEnd - range.end + LIFT_GROWTH, 0)
        );
        if (step) {
            scroller.scrollBy({
                [isVertical ? 'top' : 'left']: step,
                behavior: 'instant' as 'auto',
            });
        }
    };

    const reveal = (start: number, end: number) => {
        const scroller = getScrollParent(trackRef.current, isVertical);
        const range = getVisibleRange(scroller, isVertical);
        const origin = getOrigin();
        const before = origin + start - LIFT_GROWTH - range.start;
        const after = origin + end + LIFT_GROWTH - range.end;
        const step = before < 0 ? before : Math.max(after, 0);
        if (step) {
            scroller.scrollBy?.({
                [isVertical ? 'top' : 'left']: step,
                behavior: window.matchMedia?.(REDUCED_MOTION).matches
                    ? 'auto'
                    : 'smooth',
            });
        }
    };

    const finish = (isCancelled: boolean) => {
        const { current } = liftRef;
        if (!current) {
            return;
        }
        const { id, from, to } = current;
        const index = latest.current.ids.indexOf(id);
        liftRef.current = null;
        setActiveId(null);
        if (index !== -1) {
            latest.current.onAnnounce(
                isCancelled ? 'cancelled' : 'dropped',
                index,
                isCancelled ? index : to
            );
        }
        if (!isCancelled && to !== from) {
            latest.current.onMove(from, to);
        }
    };

    const settle = (snapshot: SortableSnapshot) => {
        if (liftRef.current) {
            pointerDrag.cancel();
            finish(true);
        }
        rest();
        const origin = trackRef.current.getBoundingClientRect();
        const places = new Map<HTMLElement, DOMRect>();
        nodes.current.forEach((node) =>
            places.set(node, node.getBoundingClientRect())
        );
        nodes.current.forEach((node, id) => {
            const before = snapshot.get(id);
            const { top, left } = places.get(node);
            const x = before ? before.x - (left - origin.left) : 0;
            const y = before ? before.y - (top - origin.top) : 0;
            if (Math.abs(x) > 0.5 || Math.abs(y) > 0.5) {
                node.style.setProperty(
                    'transform',
                    `translate3d(${x}px, ${y}px, 0)`
                );
            }
        });
        const lead = nodes.current.get(leadId.current);
        lead?.style.setProperty('z-index', '2');
        trackRef.current.getBoundingClientRect();
        nodes.current.forEach((node) => {
            node.style.removeProperty('transition');
            node.style.removeProperty('transform');
        });
        lead?.style.removeProperty('z-index');
        if (lead?.contains(document.activeElement)) {
            const place = places.get(lead);
            const start = isVertical
                ? place.top - origin.top
                : place.left - origin.left;
            reveal(start, start + (isVertical ? place.height : place.width));
        }
        leadId.current = null;
    };

    const moveTo = (from: number, to: number) => {
        const target = clamp(to, 0, latest.current.ids.length - 1);
        if (from === target || liftRef.current) {
            return;
        }
        leadId.current = latest.current.ids[from];
        latest.current.onMove(from, target);
        latest.current.onAnnounce('moved', from, target);
    };

    const stepTo = (to: number) => {
        const { current } = liftRef;
        const { slots, from } = current;
        const target = clamp(to, 0, slots.length - 1);
        if (target === current.to) {
            return;
        }
        current.to = target;
        const offset = getSlotOffset(slots, from, target);
        getNode(from)?.style.setProperty('transform', translate(offset));
        arrange(current);
        reveal(slots[from].start + offset, slots[from].end + offset);
        latest.current.onAnnounce('moved', from, target);
    };

    const handleKeyDown = (event: React.KeyboardEvent, id: SortableListId) => {
        const { current } = liftRef;
        const isToggle = event.key === ' ' || event.key === 'Enter';
        if (!current) {
            if (isToggle) {
                event.preventDefault();
                lift(id, null);
            }
            return;
        }
        if (current.isPointer) {
            return;
        }
        const targets: Record<string, number> = {
            ArrowUp: current.to - 1,
            ArrowLeft: current.to - 1,
            ArrowDown: current.to + 1,
            ArrowRight: current.to + 1,
            Home: 0,
            End: current.slots.length - 1,
        };
        if (isToggle) {
            event.preventDefault();
            finish(false);
        } else if (event.key === 'Tab') {
            finish(false);
        } else if (event.key in targets) {
            event.preventDefault();
            stepTo(targets[event.key]);
        }
    };

    const handleBlur = () => {
        if (liftRef.current && !liftRef.current.isPointer) {
            finish(true);
        }
    };

    const lean = (id: SortableListId, distance: number) => {
        const node = nodes.current.get(id);
        const limit = isVertical ? 1.4 : 3.5;
        const tilt = clamp(distance * 0.3, -limit, limit);
        node?.style.setProperty('--sortable-tilt', `${tilt.toFixed(2)}deg`);
        clearTimeout(leanTimer.current);
        leanTimer.current = setTimeout(
            () => node?.style.removeProperty('--sortable-tilt'),
            LEAN_RESET_DELAY
        );
    };

    useEffect(() => () => clearTimeout(leanTimer.current), []);

    const handlePointerDown = (
        event: React.PointerEvent<HTMLElement>,
        id: SortableListId
    ) => {
        const getPointer = (point: { clientX: number; clientY: number }) =>
            isVertical ? point.clientY : point.clientX;
        const pointerStart = getPointer(event);

        pointerDrag.start(event, {
            touchDelay: hasTouchDelay ? TOUCH_LIFT_DELAY : 0,
            onStart: () => lift(id, pointerStart),
            onMove: (_offset, nativeEvent) => {
                if (liftRef.current) {
                    const pointer = getPointer(nativeEvent);
                    lean(id, pointer - liftRef.current.pointer);
                    liftRef.current.pointer = pointer;
                    follow();
                }
            },
            onEnd: finish,
        });
    };

    useEscapeKey(activeId !== null && !pointerDrag.isDragging, () =>
        finish(true)
    );

    useEffect(() => {
        if (!pointerDrag.isDragging) {
            return undefined;
        }
        let previousTime: number | null = null;
        let frame: number;
        const tick = (time: number) => {
            if (liftRef.current && previousTime !== null) {
                scrollNearEdge(Math.min(time - previousTime, 32));
            }
            previousTime = time;
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        window.addEventListener('scroll', follow, true);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', follow, true);
        };
    }, [pointerDrag.isDragging]);

    useEffect(() => {
        if (!hasTouchDelay) {
            return undefined;
        }
        const track = trackRef.current;
        const keepPageStill = (event: TouchEvent) => {
            if (liftRef.current && event.cancelable) {
                event.preventDefault();
            }
        };
        track.addEventListener('touchmove', keepPageStill, { passive: false });
        return () => track.removeEventListener('touchmove', keepPageStill);
    }, [hasTouchDelay]);

    const registerNode = (id: SortableListId, node: HTMLElement | null) => {
        if (node) {
            nodes.current.set(id, node);
        } else {
            nodes.current.delete(id);
        }
    };

    return {
        activeId,
        isPointerDragging: pointerDrag.isDragging,
        trackRef,
        wellRef,
        registerNode,
        capture,
        settle,
        moveTo,
        handleKeyDown,
        handleBlur,
        handlePointerDown,
    };
};

export default useSortable;
