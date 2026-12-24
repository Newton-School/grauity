export const START_DISTANCE = 3;

export const FLICK_VELOCITY = 0.4;
export const FLICK_DISTANCE = 20;
export const FLICK_PROJECTION = 180;

export const VELOCITY_WINDOW = 80;
export const MIN_VELOCITY_TIME = 16;

export const RUBBER_BAND_LIMIT = 48;
export const RUBBER_BAND_STIFFNESS = 0.55;

export const SPRING_FREQUENCY = 0.0175;
export const SPRING_FRAME_TIME = 1000 / 60;
export const SPRING_MAX_FRAMES = 48;

export const BACKDROP_SETTLE_TIME = 300;

export const EXIT_EASE_SLOPE = 2.25;
export const MIN_EXIT_DURATION = 0.14;
export const MAX_EXIT_DURATION = 0.28;

export const NO_DRAG_SELECTOR = [
    'input',
    'textarea',
    'select',
    'option',
    'audio[controls]',
    'video[controls]',
    '[contenteditable]:not([contenteditable="false"])',
    '[role="slider"]',
    '[role="scrollbar"]',
    '[role="separator"][tabindex]',
    '[role="textbox"]',
    '[draggable="true"]',
    '[data-no-drag]',
].join(',');
