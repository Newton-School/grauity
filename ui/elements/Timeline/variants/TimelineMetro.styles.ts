import { css, styled } from 'styled-components';

import {
    comfortableTarget,
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    halo,
    media,
} from '../../../foundations';
import { PAGE_COLOR, SECONDARY_COLOR } from '../constants';
import { TimelineStatus } from '../types';
import { BEND_SIZE, LINE_SIZE, LINE_SPACE } from './metroMap';

const STATION_SIZE = 18;
const ROW_TOP = 4;
const STATION_CENTER = ROW_TOP + STATION_SIZE / 2;

export const StyledMetro = styled.ol`
    isolation: isolate;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledMetroLegend = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px) var(--spacing-20px, 20px);
    margin-bottom: var(--spacing-20px, 20px);
`;

export const StyledMetroTrack = styled.button<{ $color: ComponentColor }>`
    ${comfortableTarget}
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--corner-radius-4px, 4px);
    background: none;
    color: ${SECONDARY_COLOR};
    font-family: inherit;
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 18px;
    cursor: pointer;
    outline: none;
    transition: color var(--motion-control-hover, 100ms ease);

    &::before {
        content: '';
        width: 20px;
        height: ${LINE_SIZE}px;
        border-radius: var(--corner-radius-full, 9999px);
        background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
        transition: width var(--motion-release, 400ms ease-out);
    }

    &[aria-pressed='true'] {
        color: var(--text-emphasis-primary-default, #16191d);
    }

    ${media.hover} {
        &:hover {
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }

    &:focus-visible {
        ${focusRing}
        outline-offset: 2px;
    }
`;

export const StyledMetroItem = styled.li<{ $gutter: number }>`
    position: relative;
    margin: 0;
    padding: 0 0 var(--spacing-24px, 24px) ${({ $gutter }) => $gutter + 12}px;
    text-align: left;

    &:last-child {
        padding-bottom: 0;
    }
`;

const fade = css<{ $isDimmed: boolean }>`
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.24 : 1)};
    transition: opacity var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledMetroContent = styled.div<{ $isDimmed: boolean }>`
    ${fade}
    min-height: 26px;
    overflow-wrap: anywhere;
`;

export const StyledMetroLines = styled.div<{ $width: number }>`
    position: absolute;
    top: ${STATION_CENTER}px;
    bottom: ${-STATION_CENTER}px;
    left: 0;
    width: ${({ $width }) => $width}px;
    pointer-events: none;
`;

const getLineColor = (color: ComponentColor, isTravelled: boolean) =>
    isTravelled
        ? COMPONENT_COLORS[color].solid
        : `color-mix(in srgb, ${COMPONENT_COLORS[color].solid} 28%, ${PAGE_COLOR})`;

export const StyledMetroLine = styled.span<{
    $color: ComponentColor;
    $isTravelled: boolean;
    $position: number;
    $isDimmed: boolean;
}>`
    ${fade}
    position: absolute;
    top: -1px;
    bottom: ${BEND_SIZE - 1}px;
    left: ${({ $position }) => $position - LINE_SIZE / 2}px;
    width: ${LINE_SIZE}px;
    background: ${({ $color, $isTravelled }) =>
        getLineColor($color, $isTravelled)};
`;

export const StyledMetroBends = styled.svg`
    position: absolute;
    bottom: 0;
    left: 0;
    overflow: visible;
    fill: none;
`;

export const StyledMetroBend = styled.path<{
    $color: ComponentColor;
    $isTravelled: boolean;
    $isDimmed: boolean;
}>`
    ${fade}
    stroke: ${({ $color, $isTravelled }) => getLineColor($color, $isTravelled)};
    stroke-width: ${LINE_SIZE}px;
`;

const getStationColor = (
    status: TimelineStatus,
    color: ComponentColor,
    isInterchange: boolean
) => {
    if (status === 'failed') {
        return COMPONENT_COLORS.error.solid;
    }
    if (isInterchange) {
        return status === 'pending'
            ? 'var(--border-moderate-primary-default, #c9cfd9)'
            : 'var(--text-emphasis-primary-default, #16191d)';
    }
    return status === 'pending'
        ? getLineColor(color, false)
        : COMPONENT_COLORS[color].solid;
};

export const StyledMetroStop = styled.span<{
    $position: number;
    $isDimmed: boolean;
}>`
    ${fade}
    position: absolute;
    z-index: 1;
    top: ${ROW_TOP}px;
    left: ${({ $position }) => $position - STATION_SIZE / 2}px;
    display: flex;
    align-items: center;
    height: ${STATION_SIZE}px;
`;

export const StyledMetroStation = styled.span<{
    $count: number;
    $color: ComponentColor;
    $status?: TimelineStatus;
}>`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: ${({ $count }) => STATION_SIZE + ($count - 1) * LINE_SPACE}px;
    height: ${STATION_SIZE}px;
    border: 4px solid
        ${({ $count, $status, $color }) =>
        getStationColor($status, $color, $count > 1)};
    border-radius: var(--corner-radius-full, 9999px);
    background: ${PAGE_COLOR};
    box-shadow: 0 0 0 2px ${PAGE_COLOR};

    ${({ $status, $color }) =>
        $status === 'current' &&
        css`
            &::before {
                content: '';
                position: absolute;
                inset: -4px;
                border-radius: inherit;
                box-shadow: 0 0 0 5px
                    color-mix(
                        in srgb,
                        ${COMPONENT_COLORS[$color].solid} 28%,
                        transparent
                    );
                animation: ${halo} var(--motion-pulse, 1600ms ease-in-out)
                    infinite;
            }

            &::after {
                content: '';
                width: 6px;
                height: 6px;
                border-radius: inherit;
                background: ${COMPONENT_COLORS[$color].solid};
            }
        `}

    ${media.reducedMotion} {
        &::before {
            animation: none;
        }
    }
`;
