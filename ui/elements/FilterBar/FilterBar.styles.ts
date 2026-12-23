import { styled } from 'styled-components';

export const StyledFilterBar = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
    outline: none;
`;

export const StyledFilterBarControls = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: var(--spacing-12px, 12px);
`;

export const StyledFilterBarSearch = styled.div`
    flex: 1 1 160px;
    min-width: 0;
    max-width: 360px;
`;

export const StyledFilterBarActive = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledFilterBarChips = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    list-style: none;

    & > li {
        margin: 0;
    }
`;

export const StyledFilterSheet = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    padding: var(--spacing-16px, 16px);
`;

export const StyledFilterSheetActions = styled.div`
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: var(--spacing-12px, 12px);
`;
