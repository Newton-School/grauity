import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    offset,
    Placement,
    shift,
} from '@floating-ui/dom';

import { CoachmarkStep } from './types';

const HIGHLIGHT_PADDING = 4;
const CARD_OFFSET = 16;
const VIEWPORT_PADDING = 8;
const ARROW_INSET = '-7px';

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

const positionHighlight = (target: HTMLElement, highlight: HTMLElement) => {
    const { top, left, width, height } = target.getBoundingClientRect();
    Object.assign(highlight.style, {
        top: `${top - HIGHLIGHT_PADDING}px`,
        left: `${left - HIGHLIGHT_PADDING}px`,
        width: `${width + HIGHLIGHT_PADDING * 2}px`,
        height: `${height + HIGHLIGHT_PADDING * 2}px`,
    });
};

export const attachToTarget = (
    target: HTMLElement,
    highlight: HTMLElement,
    card: HTMLElement,
    arrowElement: HTMLElement,
    placement: Placement
) =>
    autoUpdate(target, card, () => {
        positionHighlight(target, highlight);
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
