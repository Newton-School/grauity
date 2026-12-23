import { css, styled } from 'styled-components';

const LEVEL_FILLS: Record<number, { size: string; opacity: number }> = {
    1: { size: '6px', opacity: 0.6 },
    2: { size: '8px', opacity: 0.75 },
    3: { size: '10px', opacity: 0.9 },
    4: { size: '12px', opacity: 1 },
};

export const StyledStreakCalendar = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-16px, 16px);
`;

export const StyledGridScroll = styled.div`
    padding: 3px;
    overflow-x: auto;
`;

export const StyledGrid = styled.table`
    border-collapse: separate;
    border-spacing: 3px;
    margin: -3px;
    font: inherit;
    text-align: left;
`;

export const StyledMonth = styled.td`
    height: var(--line-height-16px, 16px);
    padding: 0;
    white-space: nowrap;
`;

export const StyledWeekdayLabel = styled.td`
    padding: 0 var(--spacing-4px, 4px) 0 0;
    line-height: 12px;
    white-space: nowrap;
`;

export const StyledDay = styled.span<{ $level: number; $isToday?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 12px;
    height: 12px;
    border-radius: 3px;
    background: var(--bg-subtle-tertiary-default, #edeff3);

    ${({ $isToday }) =>
        $isToday &&
        css`
            box-shadow: 0 0 0 1.5px
                var(--border-emphasis-invert-primary-default, #16191d);
        `}

    ${({ $level }) =>
        $level > 0 &&
        css`
            &::before {
                content: '';
                width: ${LEVEL_FILLS[$level].size};
                height: ${LEVEL_FILLS[$level].size};
                border-radius: var(--corner-radius-2px, 2px);
                background: var(--bg-emphasis-success-default, #009965);
                opacity: ${LEVEL_FILLS[$level].opacity};
            }
        `}
`;

export const StyledCell = styled.td`
    padding: 0;
    outline: none;

    &:focus-visible > ${StyledDay} {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledLegend = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
`;

export const StyledLegendText = styled.span`
    margin: 0 var(--spacing-4px, 4px);
`;

export const StyledWeek = styled.ul`
    display: flex;
    justify-content: space-between;
    gap: var(--spacing-8px, 8px);
    max-width: 360px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledWeekDay = styled.li<{ $isToday: boolean }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-4px, 4px);

    ${({ $isToday }) =>
        $isToday &&
        css`
            color: var(--text-emphasis-primary-default, #16191d);
            font-weight: var(--font-weight-600, 600);
        `}
`;

export const StyledWeekMark = styled.span<{
    $isActive: boolean;
    $isUpcoming: boolean;
}>`
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 32px;
    height: 32px;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-subtle-tertiary-default, #edeff3);

    ${({ $isActive }) =>
        $isActive &&
        css`
            background: var(--bg-emphasis-success-default, #009965);
        `}

    ${({ $isUpcoming }) =>
        $isUpcoming &&
        css`
            border: 1.5px dashed var(--border-moderate-primary-default, #c9cfd9);
            background: transparent;
        `}
`;
