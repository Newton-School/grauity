import { css, keyframes, styled } from 'styled-components';

import {
    comfortableTarget,
    COMPONENT_COLORS,
    ComponentColor,
    container,
    fadeInUp,
    focusRing,
    media,
    SURFACES,
} from '../../foundations';
import { LINE_COLOR, LINE_WIDTH, TIMELINE_SIZES } from './constants';
import { branchFrom, trunk } from './TimelineAttachments.styles';
import {
    StyledTimelineListProps,
    StyledTimelineMarkerProps,
    TimelineAlign,
    TimelineSize,
    TimelineStatus,
    TimelineTimestampPosition,
} from './types';

const LINE_GAP = 2;
const FOCUS_RING_WIDTH = 4;
const CONTENT_GAP = 12;

const getBranchLength = (size: TimelineSize) =>
    (TIMELINE_SIZES[size].railSize + LINE_WIDTH) / 2 + CONTENT_GAP;

const land = keyframes`
    40% { transform: scale(1.22); }
`;

const arrive = keyframes`
    from { transform: scale(0.72); box-shadow: 0 0 0 0 transparent; }
    60% { transform: scale(1.12); }
`;

const landing = css`
    animation: ${land} var(--motion-release, 400ms ease-out);
`;

const getSolidMarker = (color: ComponentColor) => css`
    background: linear-gradient(
            rgba(255, 255, 255, 0.16),
            rgba(255, 255, 255, 0)
        ),
        ${COMPONENT_COLORS[color].solid};
    color: var(--text-emphasis-white-default, #ffffff);
`;

const getMarkerStyles = (status?: TimelineStatus, color?: ComponentColor) => {
    switch (status) {
        case 'completed':
            return [getSolidMarker(color ?? 'success'), landing];
        case 'failed':
            return [getSolidMarker(color ?? 'error'), landing];
        case 'current':
            return css`
                background: ${SURFACES.raised};
                box-shadow: inset 0 0 0 2px
                        ${COMPONENT_COLORS[color ?? 'brand'].solid},
                    0 0 0 4px
                        color-mix(
                            in srgb,
                            ${COMPONENT_COLORS[color ?? 'brand'].solid} 18%,
                            transparent
                        );
                color: ${COMPONENT_COLORS[color ?? 'brand'].text};
                animation: ${arrive}
                    var(--motion-listitem-enter, 400ms ease-out)
                    var(--motion-duration-200ms, 200ms) backwards;
            `;
        case 'pending':
            return css`
                background: ${SURFACES.raised};
                box-shadow: inset 0 0 0 1.5px
                    var(--border-moderate-primary-default, #c9cfd9);
                color: var(--text-emphasis-secondary-default, #5b6271);
            `;
        default:
            return css`
                background: ${COMPONENT_COLORS[color ?? 'neutral'].subtle};
                box-shadow: inset 0 0 0 1px ${SURFACES.line};
                color: ${COMPONENT_COLORS[color ?? 'neutral'].text};
            `;
    }
};

export const StyledTimeline = styled.div`
    --timeline-time-width: 88px;

    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledTimelineConnector = styled.span`
    position: absolute;
    overflow: hidden;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${LINE_COLOR};

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--timeline-line-color);
        transition: transform var(--motion-progress, 400ms ease);
    }
`;

export const StyledTimelineRail = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: none;
    align-items: center;
`;

export const StyledTimelineContent = styled.div<{ $offset?: string }>`
    flex: 1;
    min-width: 0;
    padding-top: ${({ $offset }) => $offset};
    overflow-wrap: anywhere;
`;

export const StyledTimelineTime = styled.div<{ $offset?: string }>`
    flex: none;
    box-sizing: border-box;
    width: var(--timeline-time-width, 88px);
    padding-top: calc(${({ $offset }) => $offset} + 1px);
    text-align: right;
`;

export const StyledTimelineHeader = styled.div<{ $isSpread?: boolean }>`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 var(--spacing-8px, 8px);
    ${({ $isSpread }) => $isSpread && '&&& { justify-content: space-between; }'}
`;

export const StyledTimelineText = styled.div`
    position: relative;
`;

export const StyledTimelineExtra = styled.div<{ $hasGap: boolean }>`
    margin-top: ${({ $hasGap }) => ($hasGap ? 'var(--spacing-8px, 8px)' : 0)};
`;

export const StyledTimelineMarker = styled.span<StyledTimelineMarkerProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${({ $size }) => TIMELINE_SIZES[$size].circleSize}px;
    height: ${({ $size }) => TIMELINE_SIZES[$size].circleSize}px;
    border-radius: var(--corner-radius-full, 9999px);
    transition: background-color var(--motion-progress, 400ms ease),
        box-shadow var(--motion-progress, 400ms ease);
    ${({ $status, $color }) => getMarkerStyles($status, $color)}

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }
`;

export const StyledTimelineDot = styled.span<StyledTimelineMarkerProps>`
    width: ${({ $size }) => TIMELINE_SIZES[$size].dotSize}px;
    height: ${({ $size }) => TIMELINE_SIZES[$size].dotSize}px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${({ $status, $color }) => {
        if ($status) {
            return 'currentColor';
        }
        return $color
            ? COMPONENT_COLORS[$color].solid
            : 'var(--text-emphasis-primary-disabled, #8c95a6)';
    }};
    ${({ $status, $color }) =>
        !$status &&
        css`
            box-shadow: 0 0 0 4px
                color-mix(
                    in srgb,
                    ${$color
        ? COMPONENT_COLORS[$color].solid
        : 'var(--neutral-600, #8c95a6)'}
                        18%,
                    transparent
                );
        `}
`;

export const StyledTimelineDetailsButton = styled.button`
    ${comfortableTarget}
    display: flex;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--corner-radius-full, 9999px);
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    outline: none;
    transition: transform var(--motion-release, 400ms ease-out);

    ${media.hover} {
        &:hover {
            transform: scale(1.16);
        }
    }

    &:focus-visible {
        ${focusRing}
        outline-offset: 2px;
    }
`;

export const StyledTimelineItem = styled.li<{
    $isCompleted: boolean;
    $isUpcoming: boolean;
    $hasBranches?: boolean;
    $lineColor?: string;
}>`
    --timeline-line-color: ${({ $lineColor }) => $lineColor};
    --timeline-branch-color: ${({ $isCompleted, $lineColor }) =>
        $isCompleted ? $lineColor : LINE_COLOR};

    position: relative;
    display: flex;
    margin: 0;
    padding: 0;
    text-align: left;

    &:last-child > ${StyledTimelineConnector} {
        display: none;
    }

    > ${StyledTimelineConnector}::after {
        transform: ${({ $isCompleted }) =>
        $isCompleted ? 'none' : 'var(--timeline-line-start)'};
    }

    ${({ $isUpcoming }) =>
        $isUpcoming &&
        css`
            > ${StyledTimelineConnector} {
                border-radius: 0;
                background: var(--timeline-line-dashes);
            }
        `}

    ${({ $hasBranches }) =>
        $hasBranches &&
        css`
            &:last-child {
                --timeline-trunk-display: block;
            }

            &:last-child > * > ${StyledTimelineText}::before {
                ${trunk}
                top: var(--timeline-trunk-top);
                bottom: 0;
            }
        `}
`;

const getLineStart = (
    size: TimelineSize,
    timestampPosition: TimelineTimestampPosition
) => {
    const start = (TIMELINE_SIZES[size].railSize - LINE_WIDTH) / 2;
    return timestampPosition === 'start'
        ? `calc(var(--timeline-time-width, 88px) + 12px + ${start}px)`
        : `${start}px`;
};

const getLeftStyles = (item: string) => css<StyledTimelineListProps>`
    > ${item} {
        ${({ $size }) => branchFrom('left', getBranchLength($size))}
        flex-direction: row;
        width: auto;
        margin-left: 0;
        text-align: left;
    }

    > ${item} > ${StyledTimelineConnector} {
        right: auto;
        left: ${({ $size, $timestampPosition }) =>
        getLineStart($size, $timestampPosition)};
    }

    > ${item} ${StyledTimelineHeader} {
        justify-content: flex-start;
    }
`;

const rightStyles = css<StyledTimelineListProps>`
    ${({ $size }) => branchFrom('right', getBranchLength($size))}
    flex-direction: row-reverse;
    text-align: right;

    > ${StyledTimelineConnector} {
        right: ${({ $size }) =>
        (TIMELINE_SIZES[$size].railSize - LINE_WIDTH) / 2}px;
        left: auto;
    }

    ${StyledTimelineHeader} {
        justify-content: flex-end;
    }
`;

const alternateStyles = css<StyledTimelineListProps>`
    ${({ $size }) => {
        const halfRail = TIMELINE_SIZES[$size].railSize / 2;
        return css`
            > li {
                width: calc(50% + ${halfRail}px);
            }

            > li:nth-child(odd) {
                margin-left: calc(50% - ${halfRail}px);
            }
        `;
    }}

    > li:nth-child(even) {
        ${rightStyles}
    }
`;

const verticalStyles = css<StyledTimelineListProps>`
    --timeline-line-start: scaleY(0);
    --timeline-line-dashes: linear-gradient(
            to bottom,
            ${LINE_COLOR} 60%,
            transparent 60%
        )
        0 0 / 100% 7px;
    --timeline-trunk-top: calc(
        ${({ $size }) =>
        `${TIMELINE_SIZES[$size].railSize + LINE_GAP}px - ${
            TIMELINE_SIZES[$size].contentOffset
        }`}
    );

    display: flex;
    flex-direction: column;

    > li {
        gap: var(--spacing-12px, 12px);
        padding-bottom: ${({ $size }) =>
        $size === 'small'
            ? 'var(--spacing-16px, 16px)'
            : 'var(--spacing-24px, 24px)'};
    }

    > li:last-child {
        padding-bottom: 0;
    }

    > li > ${StyledTimelineConnector} {
        top: ${({ $size }) => TIMELINE_SIZES[$size].railSize + LINE_GAP}px;
        bottom: ${LINE_GAP}px;
        width: ${LINE_WIDTH}px;

        &::after {
            transform-origin: top;
        }
    }

    ${getLeftStyles('li')}

    ${({ $align }) =>
        $align === 'right' &&
        css`
            > li {
                ${rightStyles}
            }
        `}

    ${({ $align }) =>
        $align === 'alternate' &&
        css`
            ${media.above('mobile')} {
                ${alternateStyles}
            }

            ${container.whenNarrow('mobile', getLeftStyles('li:nth-child(n)'))}
        `}
`;

const horizontalStyles = css<StyledTimelineListProps>`
    --timeline-line-start: scaleX(0);
    --timeline-line-dashes: linear-gradient(
            to right,
            ${LINE_COLOR} 60%,
            transparent 60%
        )
        0 0 / 7px 100%;

    display: flex;
    margin: -${FOCUS_RING_WIDTH}px;
    padding: ${FOCUS_RING_WIDTH}px;
    padding-bottom: var(--spacing-8px, 8px);
    overflow-x: auto;

    &:focus-visible {
        ${focusRing}
    }

    > li {
        flex: 1 0 ${({ $size }) => ($size === 'small' ? 120 : 160)}px;
        flex-direction: column;
        gap: var(--spacing-4px, 4px);
        box-sizing: border-box;
        padding-right: var(--spacing-16px, 16px);
    }

    > li > ${StyledTimelineConnector} {
        top: ${({ $size }) =>
        (TIMELINE_SIZES[$size].railSize - LINE_WIDTH) / 2}px;
        right: var(--spacing-8px, 8px);
        left: ${({ $size }) => TIMELINE_SIZES[$size].circleSize + 8}px;
        height: ${LINE_WIDTH}px;

        &::after {
            transform-origin: left;
        }
    }
`;

export const StyledTimelineList = styled.ol<StyledTimelineListProps>`
    isolation: isolate;
    margin: 0;
    padding: 0;
    list-style: none;

    ${StyledTimelineRail} {
        justify-content: ${({ $orientation }) =>
        $orientation === 'horizontal' ? 'flex-start' : 'center'};
        width: ${({ $size }) => TIMELINE_SIZES[$size].railSize}px;
        height: ${({ $size }) => TIMELINE_SIZES[$size].railSize}px;
    }

    ${({ $orientation }) =>
        $orientation === 'horizontal' ? horizontalStyles : verticalStyles}

    ${({ $revealFrom }) =>
        $revealFrom &&
        css`
            > li:nth-child(n + ${$revealFrom}) {
                animation: ${fadeInUp}
                    var(--motion-disclosure-enter, 200ms ease) both;
            }
        `}
`;

export const StyledTimelineFooter = styled.div<{ $align: TimelineAlign }>`
    display: flex;
    justify-content: ${({ $align }) =>
        $align === 'right' ? 'flex-end' : 'flex-start'};
    margin-top: var(--spacing-16px, 16px);

    button {
        ${comfortableTarget}
    }

    ${media.above('mobile')} {
        ${({ $align }) => $align === 'alternate' && 'justify-content: center;'}
    }

    ${({ $align }) =>
        $align === 'alternate' &&
        container.whenNarrow('mobile', 'justify-content: flex-start;')}
`;
