import { styled } from 'styled-components';

import { focusRing, media } from '../../../foundations';
import { LINE_COLOR, PAGE_COLOR, SECONDARY_COLOR } from '../constants';
import TimelinePanels from './TimelinePanels';
import { resetButton } from './TimelinePanels.styles';

const NODE_SIZE = 32;
const LEVEL_HEIGHT = 34;
const STEM_HEIGHT = 12;
const SCALE_HEIGHT = 48;
const PANEL_GAP = 16;
const EDGE = 20;

export const StyledRuler = styled.div<{ $levelCount: number }>`
    --timeline-nodes-height: ${({ $levelCount }) =>
        $levelCount * LEVEL_HEIGHT + STEM_HEIGHT}px;

    position: relative;
    isolation: isolate;
`;

export const StyledRulerScale = styled.div`
    --timeline-pointer: -100;

    position: relative;
    container-type: inline-size;
    height: calc(var(--timeline-nodes-height) + ${SCALE_HEIGHT}px);
    margin: 0 ${EDGE}px;
    cursor: ew-resize;
    touch-action: pan-y pinch-zoom;
    user-select: none;
`;

export const StyledRulerLine = styled.span<{
    $color?: string;
    $length?: number;
}>`
    position: absolute;
    z-index: ${({ $color }) => ($color ? 1 : 0)};
    top: var(--timeline-nodes-height);
    right: ${({ $color }) => ($color ? 0 : -EDGE)}px;
    left: ${({ $color }) => ($color ? 0 : -EDGE)}px;
    height: 2px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${({ $color }) => $color ?? LINE_COLOR};
    transform: scaleX(${({ $length }) => $length ?? 1});
    transform-origin: left;
    transition: transform var(--motion-progress, 400ms ease);
`;

export const StyledRulerTick = styled.span<{
    $position: number;
    $isMajor: boolean;
}>`
    --timeline-distance: max(
        ${({ $position }) => $position.toFixed(2)} - var(--timeline-pointer),
        var(--timeline-pointer) - ${({ $position }) => $position.toFixed(2)}
    );

    position: absolute;
    top: calc(var(--timeline-nodes-height) + 2px);
    left: ${({ $position }) => $position.toFixed(3)}%;
    width: 1px;
    height: ${({ $isMajor }) => ($isMajor ? 12 : 6)}px;
    margin-left: -0.5px;
    background: ${({ $isMajor }) =>
        $isMajor
            ? 'var(--text-emphasis-primary-disabled, #8c95a6)'
            : 'var(--border-moderate-primary-default, #c9cfd9)'};
    transform: scaleY(
        calc(1 + max(0, 1 - var(--timeline-distance) / 14) * 0.9)
    );
    transform-origin: top;
    transition: transform var(--motion-release, 400ms ease-out);
`;

export const StyledRulerLabel = styled.span<{ $position: number }>`
    position: absolute;
    z-index: 3;
    padding: 0 var(--spacing-4px, 4px);
    background: ${PAGE_COLOR};
    top: calc(var(--timeline-nodes-height) + 24px);
    left: ${({ $position }) => $position.toFixed(3)}%;
    color: ${SECONDARY_COLOR};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
    white-space: nowrap;
    transform: translateX(-50%);
    pointer-events: none;
`;

export const StyledRulerNode = styled.button<{
    $position: number;
    $level: number;
    $isActive: boolean;
}>`
    ${resetButton}
    position: absolute;
    z-index: ${({ $isActive }) => ($isActive ? 3 : 2)};
    bottom: ${({ $level }) =>
        SCALE_HEIGHT + STEM_HEIGHT + $level * LEVEL_HEIGHT}px;
    left: calc(
        ${({ $position }) => $position.toFixed(3)}% - ${NODE_SIZE / 2}px
    );
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${NODE_SIZE}px;
    height: ${NODE_SIZE}px;

    &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: calc(50% - 1px);
        width: 2px;
        height: ${({ $level }) =>
        NODE_SIZE / 2 + STEM_HEIGHT + $level * LEVEL_HEIGHT}px;
        background: ${LINE_COLOR};
    }
`;

export const StyledRulerMarker = styled.span<{ $isActive: boolean }>`
    position: relative;
    display: flex;
    padding: 2px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${PAGE_COLOR};
    transform: scale(${({ $isActive }) => ($isActive ? 1.16 : 1)});
    transition: transform var(--motion-release, 400ms ease-out);

    ${media.hover} {
        button:hover > & {
            transform: scale(1.16);
        }
    }

    button:focus-visible > & {
        ${focusRing}
    }
`;

export const StyledRulerNeedle = styled.span<{
    $position: number;
    $color: string;
}>`
    position: absolute;
    z-index: 2;
    top: calc(var(--timeline-nodes-height) - ${STEM_HEIGHT}px);
    bottom: ${-PANEL_GAP}px;
    left: 0;
    pointer-events: none;
    transform: translateX(${({ $position }) => $position.toFixed(3)}cqw);
    transition: transform var(--motion-glide, 300ms ease-out);

    &::before {
        content: '';
        position: absolute;
        inset: 0 auto 0 -1px;
        width: 2px;
        background: ${({ $color }) => $color};
    }

    &::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: -4px;
        width: 8px;
        height: 8px;
        border-radius: var(--corner-radius-full, 9999px);
        background: ${({ $color }) => $color};
        box-shadow: 0 0 0 2px ${PAGE_COLOR};
    }
`;

export const StyledRulerPanels = styled(TimelinePanels)`
    margin-top: ${PANEL_GAP}px;
`;
