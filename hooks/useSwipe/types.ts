import { RefObject } from 'react';

export type SwipeAxis = 'x' | 'y';

export type SwipeDirection = 1 | -1;

export type SwipeSide = 'top' | 'right' | 'bottom' | 'left';

export interface SwipeEnd {
    distance: number;
    velocity: number;
    isCancelled: boolean;
}

export interface SwipeSample {
    time: number;
    position: number;
}

export interface SwipePoint {
    x: number;
    y: number;
}

export interface UseSwipeParams {
    ref: RefObject<HTMLElement>;
    axis: SwipeAxis;
    isEnabled?: boolean;
    canSkipScroller?: (
        scroller: HTMLElement,
        direction: SwipeDirection
    ) => boolean;
    onStart?: () => void;
    onMove: (distance: number) => void;
    onEnd: (swipe: SwipeEnd) => void;
}

export interface ReleaseParams {
    offset: number;
    startOffset: number;
    velocity: number;
    size: number;
    restOffsets: number[];
    closeDistance: number;
    canClose: boolean;
}

export interface UseSwipePanelParams {
    panelRef: RefObject<HTMLElement>;
    surfaceRef: RefObject<HTMLElement>;
    backdropRef: RefObject<HTMLElement>;
    side: SwipeSide;
    isOpen: boolean;
    isEnabled: boolean;
    canClose?: boolean;
    closeThreshold: number;
    restIndex?: number;
    restKey?: string;
    getRestOffsets?: (size: number) => number[];
    canSkipScroller?: UseSwipeParams['canSkipScroller'];
    onRestChange?: (restIndex: number) => void;
    onSettle?: (offset: number) => void;
    onClose: () => void;
}

export interface SwipePanelExit {
    progress: number;
    transition: {
        duration: number;
        ease?: [number, number, number, number];
    };
}
