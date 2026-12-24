import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

import {
    ELEVATIONS,
    focusRing,
    media,
    SURFACES,
    whenLook,
} from '../../foundations';
import Overlay from '../Overlay';
import { DRAG_HANDLE_HEIGHT, OVERPULL_FILL } from './constants';
import {
    StyledBottomSheetContentProps,
    StyledBottomSheetProps,
    StyledDragHandleContainerProps,
} from './types';

const SHEET_BACKGROUND = 'var(--bg-subtle-primary-default, #ffffff)';

const raisedSheet = css`
    box-shadow: 0 ${OVERPULL_FILL}px 0 0 ${SHEET_BACKGROUND},
        0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.popover};
`;

export const StyledBottomSheetOverlay = styled(Overlay)<{
    $isModal: boolean;
}>`
    ${({ $isModal }) =>
        !$isModal &&
        css`
            pointer-events: none;
        `}
`;

export const StyledDragHandle = styled.span`
    display: block;
    width: 50px;
    height: 5px;
    border-radius: 4px;
    background: var(--bg-subtle-invert-tertiary-default, #23282f);
    opacity: 0.7;
    transition: transform var(--motion-duration-200ms, 200ms)
            var(--motion-spring-standard, ease-out),
        opacity var(--motion-control-hover, 100ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledSnapHandle = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 72px;
    margin: 0;
    padding: var(--spacing-10px, 10px) var(--spacing-16px, 16px);
    border: none;
    outline: none;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: inherit;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible > * {
        ${focusRing}
        outline-offset: 4px;
        opacity: 1;
    }
`;

export const StyledDragHandleContainer = styled.div<StyledDragHandleContainerProps>`
    width: 100%;
    height: ${({ $hasSnapPoints, $showHeader }) => {
        if ($hasSnapPoints) {
            return 'auto';
        }
        return $showHeader ? '24px' : `${DRAG_HANDLE_HEIGHT}px`;
    }};
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;

    ${({ $isDraggable }) =>
        $isDraggable &&
        css`
            cursor: grab;
            touch-action: none;
            -webkit-user-select: none;
            user-select: none;
        `}

    ${({ $hasSnapPoints }) =>
        $hasSnapPoints &&
        css`
            ${media.hover} {
                &:hover ${StyledDragHandle} {
                    opacity: 1;
                    transform: scale(1.125);
                }
            }
        `}
`;

export const StyledBottomSheet = styled(m.div)<StyledBottomSheetProps>`
    width: 100vw;
    height: ${({ $height }) => $height};
    max-height: 100vh;
    background: ${SHEET_BACKGROUND};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: 0 ${OVERPULL_FILL}px 0 0 ${SHEET_BACKGROUND};
    border-top-left-radius: var(--spacing-8px, 8px);
    border-top-right-radius: var(--spacing-8px, 8px);
    overflow: hidden;
    pointer-events: auto;
    z-index: var(--z-index-bottomsheet, 1300);

    position: absolute;
    top: 100vh;
    left: 0;

    @supports (height: 100dvh) {
        top: 100dvh;
    }

    &[data-dragging] {
        cursor: grabbing;
        -webkit-user-select: none;
        user-select: none;

        ${StyledDragHandleContainer} {
            cursor: grabbing;
        }

        ${StyledDragHandle} {
            opacity: 1;
            transform: scale(1.25);
        }
    }

    ${({ $isColumn }) =>
        $isColumn &&
        css`
            border-top-left-radius: var(--corner-radius-16px, 16px);
            border-top-right-radius: var(--corner-radius-16px, 16px);
            ${raisedSheet}
        `}

    ${whenLook(raisedSheet)}

    ${({ $hasSnapPoints }) =>
        $hasSnapPoints &&
        css`
            color: var(--text-emphasis-primary-default, #16191d);
        `}

    ${({ $fullScreen }) =>
        $fullScreen &&
        css`
            height: 100vh;
            border-radius: 0;

            @supports (height: 100dvh) {
                height: 100dvh;
            }
        `};

    ${({ $isColumn }) =>
        $isColumn &&
        css`
            display: flex;
            flex-direction: column;
            font-family: var(--font-family, 'Mona Sans');
        `};
`;

export const StyledBottomSheetContent = styled.div<StyledBottomSheetContentProps>`
    width: 100%;
    height: calc(100% - ${DRAG_HANDLE_HEIGHT}px);
    overflow-x: hidden;
    overflow-y: auto;

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
    }

    ${({ $height }) =>
        $height &&
        css`
            height: ${$height};
        `};

    ${({ $isColumn }) =>
        $isColumn &&
        css`
            flex: 1 1 auto;
            height: auto;
            min-height: 0;
        `}

    ${({ $hasSnapPoints }) =>
        $hasSnapPoints &&
        css`
            flex: 1;
            padding-bottom: env(safe-area-inset-bottom, 0px);
            overscroll-behavior: contain;
        `}
`;
