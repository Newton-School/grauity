import { css, styled } from 'styled-components';

const HEADER_HEIGHT = '36px';

export const StyledLeaderboard = styled.div`
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    overflow: hidden;
    background: var(--bg-subtle-primary-default, #ffffff);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledScroll = styled.div<{ $maxHeight?: string }>`
    max-height: ${({ $maxHeight }) => $maxHeight || 'none'};
    overflow: auto;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font: inherit;
    text-align: left;
`;

export const StyledColumnHeader = styled.th<{ $isEnd?: boolean }>`
    position: sticky;
    top: 0;
    z-index: 2;
    box-sizing: border-box;
    height: ${HEADER_HEIGHT};
    padding: 0 var(--spacing-12px, 12px);
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    text-align: ${({ $isEnd }) => ($isEnd ? 'right' : 'left')};
    white-space: nowrap;

    &:nth-child(2) {
        width: 100%;
    }
`;

const cellStyles = css`
    padding: var(--spacing-8px, 8px) var(--spacing-12px, 12px);
    border-top: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    height: 28px;
    font-weight: inherit;
    vertical-align: middle;
`;

export const StyledCell = styled.td<{ $isEnd?: boolean }>`
    ${cellStyles}
    text-align: ${({ $isEnd }) => ($isEnd ? 'right' : 'left')};
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
`;

export const StyledNameCell = styled.th`
    ${cellStyles}
    width: 100%;
`;

export const StyledRow = styled.tr<{ $isCurrentUser: boolean }>`
    ${({ $isCurrentUser }) =>
        $isCurrentUser &&
        css`
            ${StyledCell}, ${StyledNameCell} {
                position: sticky;
                top: ${HEADER_HEIGHT};
                bottom: 0;
                z-index: 1;
                background: var(--bg-subtle-brand-default, #e5f1ff);
            }
        `}
`;

export const StyledRankBadge = styled.span<{ $background: string }>`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    height: 24px;
    vertical-align: middle;
    padding: 0 var(--spacing-8px, 8px) 0 var(--spacing-4px, 4px);
    border-radius: var(--corner-radius-full, 9999px);
    background: ${({ $background }) => $background};
    font-weight: var(--font-weight-550, 550);
`;

export const StyledRank = styled.span`
    padding-left: var(--spacing-8px, 8px);
`;

export const StyledPerson = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
`;

export const StyledPersonText = styled.div`
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledName = styled.span`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledYou = styled.span`
    margin-left: var(--spacing-8px, 8px);
    padding: 0 var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-subtle-primary-default, #ffffff);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    white-space: nowrap;
`;

export const StyledDescription = styled.div`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    line-height: var(--line-height-18px, 18px);
`;

export const StyledRankChange = styled.span`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2px, 2px);
    vertical-align: middle;
`;

export const StyledEmpty = styled.div`
    padding: var(--spacing-32px, 32px) var(--spacing-16px, 16px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    text-align: center;
`;
