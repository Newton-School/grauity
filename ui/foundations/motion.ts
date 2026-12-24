export type CubicBezier = [number, number, number, number];

export const MOTION_DURATIONS = {
    '0ms': 0,
    '50ms': 50,
    '100ms': 100,
    '150ms': 150,
    '200ms': 200,
    '250ms': 250,
    '300ms': 300,
    '400ms': 400,
    '600ms': 600,
    '800ms': 800,
    '1600ms': 1600,
    '3200ms': 3200,
} as const;

export const MOTION_EASINGS: Record<
    'enter' | 'exit' | 'move' | 'hover' | 'drawer',
    CubicBezier
> = {
    enter: [0.23, 1, 0.32, 1],
    exit: [0.6, 0, 0.8, 0.6],
    move: [0.4, 0, 0, 1],
    hover: [0.25, 0.1, 0.25, 1],
    drawer: [0.32, 0.72, 0, 1],
};

const seconds = (duration: keyof typeof MOTION_DURATIONS) =>
    MOTION_DURATIONS[duration] / 1000;

export const MOTION_TRANSITIONS = {
    popoverEnter: {
        type: 'spring' as const,
        duration: seconds('300ms'),
        bounce: 0.2,
    },
    popoverExit: { duration: seconds('100ms'), ease: MOTION_EASINGS.exit },
    modalEnter: {
        type: 'spring' as const,
        duration: seconds('400ms'),
        bounce: 0.2,
    },
    modalExit: { duration: seconds('200ms'), ease: MOTION_EASINGS.exit },
    drawerEnter: { duration: seconds('300ms'), ease: MOTION_EASINGS.drawer },
    drawerExit: { duration: seconds('200ms'), ease: MOTION_EASINGS.exit },
    disclosureEnter: { duration: seconds('200ms'), ease: MOTION_EASINGS.move },
    disclosureExit: { duration: seconds('150ms'), ease: MOTION_EASINGS.move },
};

export const toMotionTime = (milliseconds: number) =>
    `min(${milliseconds}ms, calc(var(--motion-duration-3200ms, 3200ms) * 1000))`;
