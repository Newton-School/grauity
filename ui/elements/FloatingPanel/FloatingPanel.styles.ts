import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

import {
    container,
    ELEVATIONS,
    fadeIn,
    focusRing,
    media,
    SURFACES,
} from '../../foundations';
import { HEADER_HEIGHT, RESIZE_CURSORS } from './constants';
import { ResizeDirection } from './types';

const FLOATING =
    'var(--elevation-floating, 0px 8px 48px 0px rgba(0, 0, 0, 0.16))';

export const StyledFloatingPanel = styled(m.div)<{
    $isFixed: boolean;
    $level: number;
    $isFront: boolean;
    $isMoving: boolean;
}>`
    position: ${({ $isFixed }) => ($isFixed ? 'fixed' : 'absolute')};
    top: 0;
    left: 0;
    z-index: ${({ $isFixed, $level }) =>
        $isFixed
            ? `calc(var(--z-index-floating-action-button, 500) + ${$level + 1})`
            : $level + 1};
    box-sizing: border-box;
    border-radius: var(--corner-radius-12px, 12px);
    box-shadow: 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    outline: none;
    transition: box-shadow var(--motion-control-press, 150ms ease-out);

    &:focus-visible {
        ${focusRing}
    }

    ${({ $isFront }) =>
        $isFront &&
        css`
            box-shadow: 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift},
                ${FLOATING};
        `}

    ${({ $isMoving }) =>
        $isMoving &&
        css`
            box-shadow: 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.dialog},
                ${FLOATING};
        `}
`;

export const StyledFloatingPanelSurface = styled.div<{
    $isMinimized: boolean;
}>`
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${({ $isMinimized }) =>
        $isMinimized ? 'transparent' : SURFACES.overlay};
    backdrop-filter: ${({ $isMinimized }) =>
        $isMinimized ? 'none' : 'var(--backdrop-filter, none)'};
    overflow: hidden;
`;

export const StyledFloatingPanelHeader = styled.div<{
    $isDraggable: boolean;
    $isFront: boolean;
    $hasLine: boolean;
    $isMinimized: boolean;
}>`
    position: absolute;
    inset: 0 0 auto;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    height: ${HEADER_HEIGHT}px;
    padding: 0 var(--spacing-10px, 10px) 0 var(--spacing-16px, 16px);
    color: ${({ $isFront }) =>
        $isFront
            ? 'inherit'
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
    backdrop-filter: blur(20px) saturate(1.8);
    transition: color var(--motion-control-press, 150ms ease-out);

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        background: ${SURFACES.overlay};
        opacity: ${({ $isMinimized }) => ($isMinimized ? 1 : 0.72)};

        @supports not (backdrop-filter: blur(1px)) {
            opacity: 1;
        }
    }

    &::after {
        content: '';
        position: absolute;
        inset: auto 0 0;
        height: 1px;
        background: ${SURFACES.line};
        opacity: ${({ $hasLine }) => ($hasLine ? 1 : 0)};
        transition: opacity var(--motion-control-press, 150ms ease-out);
    }

    ${({ $isDraggable }) =>
        $isDraggable &&
        css`
            padding-left: var(--spacing-8px, 8px);
            cursor: grab;
            touch-action: none;
            user-select: none;
            -webkit-user-select: none;
        `}
`;

export const StyledFloatingPanelTitle = styled.div`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-20px, 20px);
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledFloatingPanelControls = styled.div`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-2px, 2px);
`;

const controlStyles = css`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text-emphasis-secondary-default, #5b6271);
    outline: none;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledFloatingPanelButton = styled.button`
    ${controlStyles}
    width: 28px;
    height: 28px;
    border-radius: var(--corner-radius-8px, 8px);
    cursor: pointer;
    transition: background-color var(--motion-control-hover, 100ms ease),
        color var(--motion-control-hover, 100ms ease),
        transform var(--motion-control-press, 150ms ease-out);

    &:hover {
        background: ${SURFACES.track};
        color: var(--text-emphasis-primary-default, #16191d);
    }

    &:active {
        transform: scale(var(--motion-press-scale, 0.97));
    }
`;

export const StyledFloatingPanelGrip = styled(StyledFloatingPanelButton)`
    width: 24px;
    margin-right: calc(-1 * var(--spacing-2px, 2px));
    cursor: grab;
    touch-action: none;
`;

export const StyledFloatingPanelBody = styled.div<{
    $isMinimized: boolean;
    $padding: string;
}>`
    position: absolute;
    inset: 0;
    display: ${({ $isMinimized }) => ($isMinimized ? 'none' : 'block')};
    box-sizing: border-box;
    padding: ${HEADER_HEIGHT}px ${({ $padding }) => $padding}
        ${({ $padding }) => $padding};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
    ${container.scope}
    overflow: auto;
    overscroll-behavior: contain;
    scroll-padding-top: ${HEADER_HEIGHT}px;
    animation: ${fadeIn} var(--motion-popover-enter, 150ms ease);

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
    }

    ${media.reducedMotion} {
        animation: none;
    }
`;

const EDGE = '-4px';
const CORNER_GAP = '12px';

const EDGE_PLACES: Record<ResizeDirection, string> = {
    top: `top: ${EDGE}; right: ${CORNER_GAP}; left: ${CORNER_GAP}; height: 8px;`,
    bottom: `right: ${CORNER_GAP}; bottom: ${EDGE}; left: ${CORNER_GAP}; height: 8px;`,
    left: `top: ${CORNER_GAP}; bottom: ${CORNER_GAP}; left: ${EDGE}; width: 8px;`,
    right: `top: ${CORNER_GAP}; right: ${EDGE}; bottom: ${CORNER_GAP}; width: 8px;`,
    'top-left': `top: ${EDGE}; left: ${EDGE}; width: 16px; height: 16px;`,
    'top-right': `top: ${EDGE}; right: ${EDGE}; width: 16px; height: 16px;`,
    'bottom-left': `bottom: ${EDGE}; left: ${EDGE}; width: 16px; height: 16px;`,
    'bottom-right': `right: ${EDGE}; bottom: ${EDGE}; width: 16px; height: 16px;`,
};

export const StyledFloatingPanelEdge = styled.div<{
    $direction: ResizeDirection;
}>`
    position: absolute;
    ${({ $direction }) => EDGE_PLACES[$direction]}
    cursor: ${({ $direction }) => RESIZE_CURSORS[$direction]};
    touch-action: none;
`;

export const StyledFloatingPanelCorner = styled.button`
    ${controlStyles}
    position: absolute;
    right: 0;
    bottom: 0;
    width: 24px;
    height: 24px;
    border-radius: var(--corner-radius-4px, 4px) 0
        var(--corner-radius-12px, 12px);
    cursor: nwse-resize;
    opacity: 0.5;
    touch-action: none;
    transition: opacity var(--motion-control-press, 150ms ease-out),
        color var(--motion-control-press, 150ms ease-out);

    &:hover,
    &:active,
    &:focus-visible,
    &[aria-expanded='true'] {
        color: var(--text-emphasis-primary-default, #16191d);
        opacity: 1;
    }
`;
