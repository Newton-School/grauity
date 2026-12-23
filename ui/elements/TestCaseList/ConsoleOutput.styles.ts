import { styled } from 'styled-components';

export const StyledConsoleOutput = styled.div`
    overflow: hidden;
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledConsoleHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-8px, 8px);
    min-height: var(--spacing-40px, 40px);
    padding: 0 var(--spacing-4px, 4px) 0 var(--spacing-12px, 12px);
    border-bottom: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    font-weight: var(--font-weight-550, 550);
`;

export const StyledConsoleBody = styled.div.attrs({
    role: 'region',
    tabIndex: 0,
})`
    max-height: 320px;
    padding: var(--spacing-12px, 12px);
    overflow: auto;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledStream = styled.pre`
    margin: 0;
    font-family: var(--font-family-code, 'Fira Code', monospace);
    font-size: var(--font-size-14px, 14px);
    line-height: var(--line-height-20px, 20px);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;

export const StyledErrorStream = styled.div`
    color: var(--text-emphasis-error-default, #d22d3a);

    ${StyledStream} + & {
        margin-top: var(--spacing-12px, 12px);
    }
`;

export const StyledErrorTitle = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin-bottom: var(--spacing-4px, 4px);
    font-weight: var(--font-weight-550, 550);
`;

export const StyledConsoleEmpty = styled.div`
    padding: var(--spacing-12px, 12px);
    color: var(--text-emphasis-secondary-default, #5b6271);
`;
