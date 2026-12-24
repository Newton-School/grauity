import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    offset,
    Placement,
    shift,
} from '@floating-ui/dom';

import { isMotionReduced, MOTION_DURATIONS } from '../../foundations';
import { CoachmarkStep } from './types';

const CARD_OFFSET = 16;
const VIEWPORT_PADDING = 8;
const ARROW_INSET = '-8px';

const ARROW_SIDES: Record<string, string> = {
    top: 'bottom',
    right: 'left',
    bottom: 'top',
    left: 'right',
};

export const getTarget = (step?: CoachmarkStep): HTMLElement | null => {
    if (!step?.target) {
        return null;
    }
    if (typeof step.target !== 'string') {
        return step.target.current;
    }
    try {
        return document.querySelector<HTMLElement>(step.target);
    } catch {
        return null;
    }
};

export const findStepIndex = (
    steps: CoachmarkStep[],
    from: number,
    direction: 1 | -1
): number => {
    let index = from;
    while (index >= 0 && index < steps.length) {
        if (getTarget(steps[index])) {
            return index;
        }
        index += direction;
    }
    return -1;
};

const toPixels = (value?: number) =>
    typeof value === 'number' ? `${value}px` : '';

const positionHighlight = (
    target: HTMLElement,
    highlight: HTMLElement,
    padding: number
) => {
    const { top, left, width, height } = target.getBoundingClientRect();
    Object.assign(highlight.style, {
        top: `${top - padding}px`,
        left: `${left - padding}px`,
        width: `${width + padding * 2}px`,
        height: `${height + padding * 2}px`,
    });
};

const getBox = ({ style }: HTMLElement) => ({
    top: style.top,
    left: style.left,
    width: style.width,
    height: style.height,
});

export const travelToTarget = (
    target: HTMLElement,
    highlight: HTMLElement,
    padding: number
) => {
    const from = getBox(highlight);
    positionHighlight(target, highlight, padding);
    if (
        !from.width ||
        typeof highlight.animate !== 'function' ||
        isMotionReduced(highlight)
    ) {
        return;
    }
    highlight.animate([from, getBox(highlight)], {
        duration: MOTION_DURATIONS['400ms'],
        easing: 'cubic-bezier(0.3, 0, 0, 1.08)',
    });
};

export const attachToTarget = (
    target: HTMLElement,
    highlight: HTMLElement,
    card: HTMLElement,
    arrowElement: HTMLElement,
    placement: Placement,
    highlightPadding: number
) =>
    autoUpdate(target, card, () => {
        positionHighlight(target, highlight, highlightPadding);
        computePosition(target, card, {
            placement,
            strategy: 'fixed',
            middleware: [
                offset(CARD_OFFSET),
                flip({
                    padding: VIEWPORT_PADDING,
                    fallbackAxisSideDirection: 'end',
                }),
                shift({ padding: VIEWPORT_PADDING }),
                arrow({ element: arrowElement, padding: CARD_OFFSET }),
            ],
        }).then(({ x, y, placement: finalPlacement, middlewareData }) => {
            const arrowSide = ARROW_SIDES[finalPlacement.split('-')[0]];
            Object.assign(card.style, { left: `${x}px`, top: `${y}px` });
            arrowElement.setAttribute('data-side', arrowSide);
            Object.assign(arrowElement.style, {
                left: toPixels(middlewareData.arrow?.x),
                top: toPixels(middlewareData.arrow?.y),
                right: '',
                bottom: '',
                [arrowSide]: ARROW_INSET,
            });
        });
    });
