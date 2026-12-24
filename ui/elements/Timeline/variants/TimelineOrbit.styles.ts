import { css, styled } from 'styled-components';

import { focusRing, media } from '../../../foundations';
import { LINE_COLOR, PAGE_COLOR, SECONDARY_COLOR } from '../constants';
import TimelinePanels from './TimelinePanels';
import { resetButton } from './TimelinePanels.styles';

export const ORBIT_RADIUS = 360;
export const ORBIT_STEP = 20;

const APEX = 44;
const NODE_SIZE = 40;
const PANEL_TOP = 92;
const EDGE_FADE = 40;
const TURN = 'var(--timeline-turn, 0deg)';

const turning = css`
    transition-property: transform, stroke-dasharray, stroke-dashoffset;
    transition-duration: var(--motion-duration-600ms, 600ms);
    transition-timing-function: var(
        --motion-spring-gentle,
        cubic-bezier(0.2, 0, 0, 1)
    );

    [data-swiping] & {
        transition: none;
    }

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledOrbit = styled.div`
    position: relative;
    display: flow-root;
    isolation: isolate;
`;

export const StyledOrbitDial = styled.div`
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: grab;
    touch-action: pan-y pinch-zoom;
    user-select: none;
    mask-image: linear-gradient(
            #000 ${APEX + 40}px,
            transparent min(100%, ${APEX + 176}px)
        ),
        linear-gradient(
            90deg,
            transparent,
            #000 ${EDGE_FADE}px calc(100% - ${EDGE_FADE}px),
            transparent
        );
    mask-composite: intersect;

    &::before {
        content: '';
        position: absolute;
        top: ${APEX}px;
        left: calc(50% - ${ORBIT_RADIUS}px);
        width: ${ORBIT_RADIUS * 2}px;
        height: ${ORBIT_RADIUS * 2}px;
        border-radius: 50%;
        background: radial-gradient(
            circle at 50% 0%,
            color-mix(
                in srgb,
                var(--bg-emphasis-brand-default, #0673f9) 16%,
                transparent
            ),
            transparent 36%
        );
    }

    &[data-swiping] {
        cursor: grabbing;
    }
`;

export const StyledOrbitScale = styled.svg`
    position: absolute;
    top: ${APEX - 1}px;
    left: calc(50% - ${ORBIT_RADIUS + 1}px);
    overflow: visible;
    fill: none;
    pointer-events: none;

    circle {
        ${turning}
        transform-origin: center;
    }
`;

export const StyledOrbitTrack = styled.circle`
    stroke: ${LINE_COLOR};
    stroke-width: 2px;
`;

export const StyledOrbitProgress = styled.circle<{ $color: string }>`
    transform: rotate(${TURN});
    stroke: ${({ $color }) => $color};
    stroke-width: 2px;
`;

export const StyledOrbitTicks = styled.circle<{ $offset: number }>`
    transform: rotate(
        calc(${({ $offset }) => $offset * ORBIT_STEP}deg + ${TURN})
    );
    stroke: var(--border-moderate-primary-default, #c9cfd9);
    stroke-width: 6px;
`;

export const StyledOrbitNode = styled.button<{
    $offset: number;
    $isVisible: boolean;
}>`
    ${resetButton}
    ${turning}
    --timeline-node-angle: calc(
        ${({ $offset }) => $offset * ORBIT_STEP}deg + ${TURN}
    );

    position: absolute;
    top: ${APEX + ORBIT_RADIUS - NODE_SIZE / 2}px;
    left: calc(50% - ${NODE_SIZE / 2}px);
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${NODE_SIZE}px;
    height: ${NODE_SIZE}px;
    transform: rotate(var(--timeline-node-angle)) translateY(${-ORBIT_RADIUS}px)
        rotate(calc(-1 * var(--timeline-node-angle)));
    visibility: ${({ $isVisible }) => ($isVisible ? 'visible' : 'hidden')};
`;

export const StyledOrbitMarker = styled.span<{ $isActive: boolean }>`
    display: flex;
    padding: 4px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${PAGE_COLOR};
    transform: scale(${({ $isActive }) => ($isActive ? 1.4 : 1)});
    transition: transform var(--motion-release, 400ms ease-out);

    ${media.hover} {
        button:hover > & {
            transform: scale(${({ $isActive }) => ($isActive ? 1.4 : 1.16)});
        }
    }

    button:focus-visible > & {
        ${focusRing}
    }
`;

export const StyledOrbitTime = styled.span<{ $isActive: boolean }>`
    position: absolute;
    bottom: calc(100% + 2px);
    left: 50%;
    max-width: 112px;
    overflow: hidden;
    color: ${SECONDARY_COLOR};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: ${({ $isActive }) => ($isActive ? 0 : 1)};
    transform: translateX(-50%);
    transition: opacity var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledOrbitPanels = styled(TimelinePanels)`
    box-sizing: border-box;
    width: 100%;
    max-width: 392px;
    margin: ${PANEL_TOP}px auto 0;
`;
