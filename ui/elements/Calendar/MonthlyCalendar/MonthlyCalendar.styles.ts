import { css, styled } from 'styled-components';

import { StyledDivProps } from '../../../../common/types';
import { DATE_SIZE, DAYS_IN_WEEK, GRID_GAP } from './constants';
import {
    GridContainerRows,
    StyledDateCircleProps,
    StyledDateTextProps,
    StyledMonthlyCalendarGridItemProps,
    StyledOverflowEventsListContainerProps,
} from './types';

export const StyledDateCircle = styled.div<StyledDateCircleProps>`
    font-family: var(--font-family, 'Mona Sans');
    box-sizing: border-box;
    display: flex;
    padding: 4px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 32px;
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    min-width: ${DATE_SIZE}px;
    min-height: ${DATE_SIZE}px;

    ${({ $isInActiveMonth }) =>
        $isInActiveMonth &&
        css`
            background: var(--bg-subtle-secondary-default, #f6f7f9);
        `}

    ${({ $isToday }) =>
        $isToday &&
        css`
            background: var(--bg-emphasis-brand-default, #0673f9);
        `}

    ${({ $backgroundColor }) =>
        $backgroundColor &&
        css`
            background: ${$backgroundColor};
        `}
`;

export const StyledDateCircleText = styled.span<StyledDateTextProps>`
    color: var(--text-emphasis-secondary-default, #5b6271);
    text-align: center;
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%;
    letter-spacing: 0.4px;

    ${({ $isToday }) =>
        $isToday &&
        css`
            color: var(--text-emphasis-white-default, #ffffff);
        `}

    ${({ $textColor }) =>
        $textColor &&
        css`
            color: ${$textColor};
        `}
`;

export const StyledMonthlyCalendarGridItem = styled.div<StyledMonthlyCalendarGridItemProps>`
    box-sizing: border-box;
    display: flex;
    padding: 8px;
    flex-direction: column;
    align-items: flex-end;
    gap: ${GRID_GAP}px;
    flex: 1;

    border: 1px solid var(--border-subtle-primary-disabled, #edeff3);
    background: ${({ $backgroundColor }) => $backgroundColor};

    width: 100%;
    height: 100%;

    overflow: hidden;
`;

export const StyledMonthlyCalendarGrid = styled.div<GridContainerRows>`
    box-sizing: border-box;
    display: grid;
    grid-template-columns: repeat(${DAYS_IN_WEEK}, 1fr);
    grid-template-rows: repeat(${({ $rows }) => $rows}, 1fr);
    width: 100%;
    height: 100%;
`;

export const StyledMonthlyCalendarGridContainer = styled.div<StyledDivProps>`
    font-family: var(--font-family, 'Mona Sans');
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
`;

export const StyledOverflowIndicator = styled.div<StyledDivProps>`
    cursor: pointer;
    display: flex;
    padding: 0px 4px;
    align-items: flex-start;
    gap: 4px;
    align-self: stretch;
    border-radius: 4px;
    border: 1px solid var(--border-subtle-primary-disabled, #edeff3);
    background: var(--bg-subtle-secondary-default, #f6f7f9);

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledOverflowIndicatorText = styled.span`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    flex: 1 0 0;
    overflow: hidden;
    color: var(--text-emphasis-primary-default, #16191d);
    text-overflow: ellipsis;
    font-size: 10px;
    font-style: normal;
    font-weight: 600;
    line-height: 14.4px;
    letter-spacing: 0.1px;
    margin: auto;
`;

export const StyledDayOfWeekHeader = styled.div`
    box-sizing: border-box;
    display: grid;
    grid-template-columns: repeat(7, 1fr);
`;

export const StyledCalendarHeader = styled.div<StyledDivProps>`
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--bg-subtle-primary-default, #ffffff);
    box-shadow: var(--elevation-popover, 0px 0px 24px 0px rgba(0, 0, 0, 0.12));
`;

export const StyledDayOfWeekHeaderItem = styled.div<StyledDivProps>`
    display: flex;
    padding: var(--spacing-12px, 12px);
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
    flex: 1 0 0;
    align-self: stretch;
    border: 1px solid var(--border-subtle-primary-disabled, #edeff3);
    background: var(--bg-subtle-primary-default, #ffffff);
`;

export const StyledDayOfWeekHeaderItemText = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    text-align: center;
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%;
    letter-spacing: 0.4px;
`;

export const StyledMonthlyGridItemContainer = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    overflow: hidden;
`;

export const StyledOverflowEventsListContainer = styled.div<StyledOverflowEventsListContainerProps>`
    display: flex;
    width: 189px;
    padding: 8px;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--spacing-4px, 4px);

    border-radius: 12px;
    border: 2px solid var(--border-subtle-brand-default, #61a8ff);
    background: var(--bg-subtle-brand-default, #e5f1ff);
    box-shadow: var(--elevation-floating, 0px 8px 48px 0px rgba(0, 0, 0, 0.16));

    ${({ $width }) =>
        $width &&
        css`
            width: ${$width}px;
        `}
`;

export const StyledCalendarMonthButton = styled.div<StyledDivProps>`
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px 0px;
    gap: var(--spacing-16px, 16px);
`;

export const StyledCalendarControlsText = styled.span`
    font-family: var(--font-family, 'Mona Sans');
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: 16px;
    font-style: normal;
    line-height: 14.4px;
    letter-spacing: 0.1px;
`;
