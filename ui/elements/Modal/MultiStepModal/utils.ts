import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    offset,
    Placement,
    shift,
} from '@floating-ui/dom';

import { isMotionReduced } from '../../../foundations';

const CARD_GAP = 14;
const VIEWPORT_PADDING = 8;
const ARROW_PADDING = 16;
const TRAVEL_ANIMATION = {
    duration: 450,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
};

const ARROW_SIDES: Record<string, string> = {
    top: 'bottom',
    right: 'left',
    bottom: 'top',
    left: 'right',
};

interface TourElements {
    highlight: HTMLElement;
    card: HTMLElement;
    arrowElement: HTMLElement;
}

interface TourOptions {
    placement: Placement;
    padding: number;
}

const toPixels = (value?: number) => (value === undefined ? '' : `${value}px`);

const getHighlightRadius = (target: HTMLElement, padding: number) => {
    const { borderTopLeftRadius } = getComputedStyle(target);
    const { width, height } = target.getBoundingClientRect();
    const half = Math.min(width, height) / 2;
    const radius = parseFloat(borderTopLeftRadius) || 0;
    return (
        Math.min(borderTopLeftRadius.endsWith('%') ? half : radius, half) +
        padding
    );
};

const placeHighlight = (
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

const moveHighlight = (highlight: HTMLElement, place: () => void) => {
    const isPlaced = highlight.style.width !== '';
    const from = highlight.getBoundingClientRect();
    highlight.getAnimations?.().forEach((animation) => animation.cancel());
    place();
    if (!isPlaced || !highlight.animate || isMotionReduced()) {
        return;
    }
    const to = highlight.getBoundingClientRect();
    highlight.animate(
        [
            {
                translate: `${from.left - to.left}px ${from.top - to.top}px`,
                width: `${from.width}px`,
                height: `${from.height}px`,
            },
            {
                translate: '0px 0px',
                width: `${to.width}px`,
                height: `${to.height}px`,
            },
        ],
        TRAVEL_ANIMATION
    );
};

const scrollToTarget = (target: HTMLElement) => {
    const { top, bottom } = target.getBoundingClientRect();
    const isInView = top >= 0 && bottom <= window.innerHeight;
    target.scrollIntoView?.({
        behavior: isMotionReduced() ? 'auto' : 'smooth',
        block: isInView ? 'nearest' : 'center',
        inline: 'nearest',
    });
};

export const centerTour = ({ highlight, card }: TourElements) => {
    moveHighlight(highlight, () =>
        Object.assign(highlight.style, {
            top: '50%',
            left: '50%',
            width: '0px',
            height: '0px',
        })
    );
    Object.assign(card.style, { top: '', left: '' });
};

export const attachTour = (
    target: HTMLElement,
    { highlight, card, arrowElement }: TourElements,
    { placement, padding }: TourOptions
) => {
    scrollToTarget(target);
    moveHighlight(highlight, () => {
        placeHighlight(target, highlight, padding);
        Object.assign(highlight.style, {
            borderRadius: `${getHighlightRadius(target, padding)}px`,
        });
    });
    return autoUpdate(target, card, () => {
        placeHighlight(target, highlight, padding);
        computePosition(target, card, {
            placement,
            strategy: 'fixed',
            middleware: [
                offset(CARD_GAP + padding),
                flip({
                    crossAxis: false,
                    padding: VIEWPORT_PADDING,
                    fallbackAxisSideDirection: 'end',
                }),
                shift({ padding: VIEWPORT_PADDING }),
                arrow({ element: arrowElement, padding: ARROW_PADDING }),
            ],
        }).then(({ x, y, placement: finalPlacement, middlewareData }) => {
            Object.assign(card.style, { left: `${x}px`, top: `${y}px` });
            Object.assign(arrowElement.style, {
                left: toPixels(middlewareData.arrow?.x),
                top: toPixels(middlewareData.arrow?.y),
            });
            arrowElement.setAttribute(
                'data-side',
                ARROW_SIDES[finalPlacement.split('-')[0]]
            );
        });
    });
};

export const keepFocusInside = (
    container: HTMLElement,
    event: KeyboardEvent
) => {
    const items = Array.from(
        container.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
    );
    if (!items.length) {
        return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const { activeElement } = document;
    const edge = event.shiftKey ? first : last;
    if (activeElement === edge || !container.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    }
};
