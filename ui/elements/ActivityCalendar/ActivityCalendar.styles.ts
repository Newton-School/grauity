import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    media,
    SURFACES,
} from '../../foundations';
import { CELL_SIZES, LEVEL_MIX } from './constants';
import { ActivityCalendarSize } from './types';

const getLevelStyles = (color: ComponentColor) =>
    Object.keys(LEVEL_MIX)
        .map(
            (level) => `
                [data-day='${level}'] {
                    background: ${COMPONENT_COLORS[color].solid};
                    background: color-mix(in srgb, ${
    COMPONENT_COLORS[color].solid
} ${
    LEVEL_MIX[Number(level)]
}%, var(--bg-subtle-raised-default, #ffffff));
                }
            `
        )
        .join('');

export const StyledActivityCalendar = styled.div<{
    $size: ActivityCalendarSize;
    $color: ComponentColor;
}>`
    ${({ $size }) => css`
        --activity-cell: ${CELL_SIZES[$size].cell}px;
        --activity-gap: ${CELL_SIZES[$size].gap}px;
        --activity-radius: ${CELL_SIZES[$size].radius}px;
        --activity-mark: ${CELL_SIZES[$size].mark}px;
    `}

    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 16px;

    [data-day] {
        display: block;
        width: var(--activity-cell);
        height: var(--activity-cell);
        border-radius: var(--activity-radius);
        background: ${SURFACES.track};
        forced-color-adjust: none;
        transition: transform var(--motion-release, 400ms ease-out);
    }

    ${({ $color }) => getLevelStyles($color)}

    [data-today] {
        box-shadow: 0 0 0 1.5px var(--bg-subtle-raised-default, #ffffff),
            0 0 0 3px var(--text-emphasis-primary-default, #16191d);
    }

    ${media.reducedMotion} {
        [data-day] {
            transition: none;
        }
    }
`;

export const StyledGridScroll = styled.div`
    margin: -4px;
    padding: 4px;
    overflow-x: auto;
`;

const DIAGONAL_WIPE = 'linear-gradient(110deg, #000 36%, transparent 60%)';

const reveal = keyframes`
    from {
        mask: ${DIAGONAL_WIPE} 100% 0 / 280% 100% no-repeat;
    }
    to {
        mask: ${DIAGONAL_WIPE} 0% 0 / 280% 100% no-repeat;
    }
`;

export const StyledGrid = styled.table<{
    $shouldAnimateOnMount: boolean;
    $isClickable: boolean;
}>`
    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${reveal} var(--motion-chart-enter, 600ms ease);
        `}

    ${media.reducedMotion} {
        animation: none;
    }

    border-collapse: separate;
    border-spacing: var(--activity-gap);
    margin: calc(-1 * var(--activity-gap));
    font: inherit;
    text-align: left;

    [data-date] {
        padding: 0;
        cursor: ${({ $isClickable }) => ($isClickable ? 'pointer' : 'default')};
        outline: none;

        &:focus-visible [data-day] {
            ${focusRing}
        }
    }

    ${media.hover} {
        [data-date]:hover [data-day] {
            position: relative;
            z-index: 1;
            transform: scale(1.45);
        }

        [data-date]:hover + [data-date] [data-day],
        [data-date]:has(+ :hover) [data-day] {
            transform: scale(1.18);
        }
    }
`;

export const StyledMonth = styled.td`
    height: 18px;
    padding: 0;
    vertical-align: top;
    white-space: nowrap;
`;

export const StyledWeekdayLabel = styled.td`
    padding: 0 var(--spacing-8px, 8px) 0 0;
    line-height: var(--activity-cell);
    white-space: nowrap;
`;

export const StyledActivityFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-4px, 4px) var(--spacing-16px, 16px);
`;

export const StyledLegend = styled.div`
    display: flex;
    align-items: center;
    gap: var(--activity-gap);
    margin-left: auto;
`;

export const StyledLegendText = styled.span`
    margin: 0 var(--spacing-4px, 4px);
`;

export const StyledWeek = styled.ul`
    display: grid;
    grid-template-columns: repeat(7, minmax(var(--activity-mark), 1fr));
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledWeekDay = styled.li<{
    $color: ComponentColor;
    $isToday: boolean;
    $isJoinedBefore: boolean;
    $isJoinedAfter: boolean;
}>`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    isolation: isolate;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        right: ${({ $isJoinedAfter }) => ($isJoinedAfter ? '-1px' : '50%')};
        left: ${({ $isJoinedBefore }) => ($isJoinedBefore ? '-1px' : '50%')};
        z-index: -1;
        height: var(--activity-mark);
        background: ${({ $color }) => COMPONENT_COLORS[$color].subtle};
    }

    ${({ $isToday }) =>
        $isToday &&
        css`
            color: var(--text-emphasis-primary-default, #16191d);
            font-weight: var(--font-weight-550, 550);
        `}
`;

export const StyledWeekMark = styled.span<{
    $color: ComponentColor;
    $isActive: boolean;
    $isUpcoming: boolean;
    $isToday: boolean;
    $isClickable: boolean;
}>`
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--activity-mark);
    height: var(--activity-mark);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: ${SURFACES.track};
    color: var(--text-emphasis-white-default, #ffffff);
    cursor: ${({ $isClickable }) => ($isClickable ? 'pointer' : 'default')};
    outline: none;

    ${({ $isActive, $color }) =>
        $isActive &&
        css`
            background: linear-gradient(
                    rgba(255, 255, 255, 0.16),
                    rgba(255, 255, 255, 0)
                ),
                ${COMPONENT_COLORS[$color].solid};
        `}

    ${({ $isUpcoming }) =>
        $isUpcoming &&
        css`
            border: 1.5px dashed var(--border-moderate-primary-default, #c9cfd9);
            background: transparent;
        `}

    ${({ $isToday, $color }) =>
        $isToday &&
        css`
            box-shadow: 0 0 0 4px
                color-mix(
                    in srgb,
                    ${COMPONENT_COLORS[$color].solid} 24%,
                    transparent
                );
        `}

    &:focus-visible {
        ${focusRing}
    }
`;
