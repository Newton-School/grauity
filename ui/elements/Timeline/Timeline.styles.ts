import { css, styled } from 'styled-components';

import { fadeInUp, media } from '../../foundations';
import { TIMELINE_SIZES } from './constants';
import {
    StyledTimelineListProps,
    StyledTimelineMarkerProps,
    TimelineAlign,
    TimelineStatus,
} from './types';

const LINE_WIDTH = 2;
const FOCUS_RING_WIDTH = 3;

const MARKER_STATUS_STYLES: Record<TimelineStatus, ReturnType<typeof css>> = {
    completed: css`
        background: var(--bg-emphasis-success-default, #009965);
        color: var(--text-emphasis-white-default, #ffffff);
    `,
    current: css`
        background: var(--bg-emphasis-brand-default, #0673f9);
        color: var(--text-emphasis-white-default, #ffffff);
    `,
    pending: css`
        background: var(--bg-subtle-tertiary-default, #edeff3);
        color: var(--text-emphasis-secondary-default, #5b6271);
    `,
    failed: css`
        background: var(--bg-emphasis-error-default, #d22d3a);
        color: var(--text-emphasis-white-default, #ffffff);
    `,
};

export const StyledTimeline = styled.div`
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledTimelineConnector = styled.span`
    position: absolute;
    overflow: hidden;
    background: var(--border-subtle-primary-default, #e1e5ea);

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--bg-emphasis-success-default, #009965);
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

export const StyledTimelineHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 var(--spacing-8px, 8px);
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
    background: var(--bg-subtle-tertiary-default, #edeff3);
    color: var(--text-emphasis-secondary-default, #5b6271);
    ${({ $status }) => $status && MARKER_STATUS_STYLES[$status]}
`;

export const StyledTimelineDot = styled.span<StyledTimelineMarkerProps>`
    width: ${({ $size }) => TIMELINE_SIZES[$size].dotSize}px;
    height: ${({ $size }) => TIMELINE_SIZES[$size].dotSize}px;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${({ $status }) =>
        $status
            ? 'currentColor'
            : 'var(--text-emphasis-primary-disabled, #8c95a6)'};
`;

export const StyledTimelineItem = styled.li<{ $isCompleted: boolean }>`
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
`;

const leftStyles = css<StyledTimelineListProps>`
    > li {
        flex-direction: row;
        width: auto;
        margin-left: 0;
        text-align: left;
    }

    > li > ${StyledTimelineConnector} {
        right: auto;
        left: ${({ $size }) =>
        (TIMELINE_SIZES[$size].railSize - LINE_WIDTH) / 2}px;
    }

    > li ${StyledTimelineHeader} {
        justify-content: flex-start;
    }
`;

const rightStyles = css<StyledTimelineListProps>`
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
        top: ${({ $size }) => TIMELINE_SIZES[$size].railSize / 2}px;
        bottom: ${({ $size }) => TIMELINE_SIZES[$size].railSize / -2}px;
        width: ${LINE_WIDTH}px;

        &::after {
            transform-origin: top;
        }
    }

    ${leftStyles}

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
        `}
`;

const horizontalStyles = css<StyledTimelineListProps>`
    --timeline-line-start: scaleX(0);

    display: flex;
    margin: -${FOCUS_RING_WIDTH}px;
    padding: ${FOCUS_RING_WIDTH}px;
    padding-bottom: var(--spacing-8px, 8px);
    overflow-x: auto;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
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
        right: 0;
        left: 0;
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

    ${media.above('mobile')} {
        ${({ $align }) => $align === 'alternate' && 'justify-content: center;'}
    }
`;
