import { MOTION_TRANSITIONS } from '../../foundations';

export const MODAL_ANIMATION_DURATION_SECONDS =
    MOTION_TRANSITIONS.modalEnter.duration;

export const MODAL_EXIT_ANIMATION_DURATION_SECONDS =
    MOTION_TRANSITIONS.modalExit.duration;

const { modalEnter, modalExit } = MOTION_TRANSITIONS;

export enum MODAL_MOTION_VARIANT_TYPES_ENUM {
    SLIDE = 'slide',
    SLIDE_REVERSE = 'slide-reverse',
    FADE = 'fade',
    EMANATE = 'emanate',
}

export const MODAL_MOTION_ANIMATION_TYPES = {
    [MODAL_MOTION_VARIANT_TYPES_ENUM.SLIDE]: {
        variants: {
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0, transition: modalEnter },
            exit: { opacity: 0, y: 50, transition: modalExit },
        },
    },
    [MODAL_MOTION_VARIANT_TYPES_ENUM.SLIDE_REVERSE]: {
        variants: {
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: modalEnter },
            exit: { opacity: 0, y: -50, transition: modalExit },
        },
    },
    [MODAL_MOTION_VARIANT_TYPES_ENUM.FADE]: {
        variants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: modalEnter },
            exit: { opacity: 0, transition: modalExit },
        },
    },
    [MODAL_MOTION_VARIANT_TYPES_ENUM.EMANATE]: {},
};
