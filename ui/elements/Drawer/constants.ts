import { DrawerSide } from './types';

export const ANIMATION_DURATION_IN_MILLISECONDS = 300;
export const DRAWER_TRANSITION = {
    duration: ANIMATION_DURATION_IN_MILLISECONDS / 1000,
};

export const RESIZE_STEP = 16;
export const RESIZE_LARGE_STEP = 64;

export const GRIP_SIZE = 24;
export const GRIP_OVERLAP = 4;

const RADIUS = 'var(--corner-radius-16px, 16px)';

export const DRAWER_RADIUS: Record<DrawerSide, string> = {
    left: `0 ${RADIUS} ${RADIUS} 0`,
    right: `${RADIUS} 0 0 ${RADIUS}`,
    top: `0 0 ${RADIUS} ${RADIUS}`,
    bottom: `${RADIUS} ${RADIUS} 0 0`,
};

export const DRAWER_CONTENT_RADIUS: Record<DrawerSide, string> = {
    left: `0 0 ${RADIUS} 0`,
    right: `0 0 0 ${RADIUS}`,
    top: DRAWER_RADIUS.top,
    bottom: '0',
};

export const DRAWER_OVERPULL_FILL: Record<DrawerSide, string> = {
    left: '-64px 0',
    right: '64px 0',
    top: '0 -64px',
    bottom: '0 64px',
};
