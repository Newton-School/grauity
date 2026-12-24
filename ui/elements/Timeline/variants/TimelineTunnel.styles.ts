import { css, styled } from 'styled-components';

import { focusRing, media, whenNarrow } from '../../../foundations';
import { SECONDARY_COLOR } from '../constants';
import {
    PANEL_PADDING,
    resetButton,
    StyledTimelineCard,
} from './TimelinePanels.styles';

const TUNNEL_DEPTH = 4;

const CARD_DISTANCE = 96;
const PASSED_DISTANCE = 120;
const SHADOW_SPACE = 32;
const HORIZON = 72;
const TICK_HEIGHT = 24;

export const StyledTunnel = styled.div`
    isolation: isolate;
    display: flex;
    overflow: clip;
    overflow-clip-margin: ${SHADOW_SPACE}px;
    gap: var(--spacing-24px, 24px);

    ${whenNarrow('mobile', 'gap: var(--spacing-8px, 8px);')}
`;

export const StyledTunnelStage = styled.div`
    --tilt-x: 0;
    --tilt-y: 0;

    display: grid;
    flex: 1;
    min-width: 0;
    padding-top: ${HORIZON}px;
    perspective: 900px;
    perspective-origin: calc(50% + var(--tilt-x) * 96px)
        calc(-160px + var(--tilt-y) * 32px);
    transition: perspective-origin var(--motion-glide, 300ms ease-out);
`;

const getCardTransform = ({ $offset }: { $offset: number }) => {
    if ($offset < 0) {
        return css`
            transform: translateZ(${PASSED_DISTANCE}px);
            opacity: 0;
            visibility: hidden;
        `;
    }
    const depth = Math.min($offset, TUNNEL_DEPTH);
    return css`
        transform: translateZ(${-CARD_DISTANCE * depth}px);
        opacity: ${depth === TUNNEL_DEPTH ? 0 : 1};
        visibility: ${depth === TUNNEL_DEPTH ? 'hidden' : 'visible'};
    `;
};

export const StyledTunnelCard = styled(StyledTimelineCard)<{
    $offset: number;
    $layer: number;
    $color: string;
}>`
    ${getCardTransform}
    position: relative;
    z-index: ${({ $layer }) => $layer};
    grid-area: 1 / 1;
    min-width: 0;
    padding: ${PANEL_PADDING}px;
    ${whenNarrow('mobile', 'padding: var(--spacing-16px, 16px);')}
    border-top: 3px solid ${({ $color }) => $color};
    cursor: ${({ $offset }) => ($offset > 0 ? 'pointer' : 'auto')};
    transition: transform var(--motion-duration-600ms, 600ms)
            var(--motion-spring-gentle, cubic-bezier(0.2, 0, 0, 1)),
        opacity var(--motion-duration-200ms, 200ms) ease,
        visibility 0s
            ${({ $offset }) =>
        $offset < 0 ? 'var(--motion-duration-200ms, 200ms)' : '0ms'};

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledTunnelContent = styled.div<{ $isActive: boolean }>`
    opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
    visibility: ${({ $isActive }) => ($isActive ? 'visible' : 'hidden')};
    transition: opacity var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledTunnelMarker = styled.span`
    float: right;
    margin: ${-PANEL_PADDING / 5}px 0 0 var(--spacing-12px, 12px);
`;

export const StyledTunnelScale = styled.div<{ $count: number }>`
    --timeline-pointer: -10;

    display: flex;
    flex: none;
    flex-direction: column;
    justify-content: center;
    min-height: ${({ $count }) => Math.min($count * TICK_HEIGHT, 480)}px;
`;

export const StyledTunnelTick = styled.button<{
    $position: number;
    $isActive: boolean;
    $color: string;
}>`
    ${resetButton}
    --timeline-distance: max(
        ${({ $position }) => $position} - var(--timeline-pointer),
        var(--timeline-pointer) - ${({ $position }) => $position}
    );

    display: flex;
    flex: 0 1 ${TICK_HEIGHT}px;
    align-items: center;
    justify-content: flex-end;
    gap: var(--spacing-8px, 8px);
    min-height: 0;
    border-radius: var(--corner-radius-4px, 4px);
    color: ${({ $isActive }) =>
        $isActive
            ? 'var(--text-emphasis-primary-default, #16191d)'
            : SECONDARY_COLOR};
    font-size: var(--font-size-12px, 12px);
    font-weight: ${({ $isActive }) =>
        $isActive
            ? 'var(--font-weight-550, 550)'
            : 'var(--font-weight-450, 450)'};
    line-height: 18px;
    white-space: nowrap;
    transition: color var(--motion-control-hover, 100ms ease);

    &::after {
        content: '';
        flex: none;
        width: 32px;
        height: ${({ $isActive }) => ($isActive ? 4 : 2)}px;
        border-radius: var(--corner-radius-full, 9999px);
        background: ${({ $color }) => $color};
        transform: scaleX(
            ${({ $isActive }) =>
        $isActive
            ? 1
            : 'calc(0.36 + max(0, 1 - var(--timeline-distance) / 3) * 0.5)'}
        );
        transform-origin: right;
        transition: transform var(--motion-release, 400ms ease-out);
    }

    &:focus-visible {
        ${focusRing}
    }

    ${whenNarrow('mobile', 'span[data-time] { display: none; }')}
`;
