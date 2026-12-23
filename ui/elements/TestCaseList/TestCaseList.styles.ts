import { css, styled } from 'styled-components';

import { fadeInUp, media, spin } from '../../foundations';

export const StyledTestCaseList = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-20px, 20px);
`;

export const StyledSummary = styled.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
`;

export const StyledTitle = styled.span`
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-24px, 24px);
`;

export const StyledCount = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-variant-numeric: tabular-nums;
`;

export const StyledEmpty = styled.div`
    padding: var(--spacing-16px, 16px);
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    text-align: center;
`;

export const StyledRows = styled.ul`
    margin: 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-primary-default, #ffffff);
    list-style: none;
`;

export const StyledRow = styled.li`
    & + & {
        border-top: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    }
`;

const headerStyles = css`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    padding: var(--spacing-8px, 8px) var(--spacing-12px, 12px);
`;

export const StyledHeader = styled.div`
    ${headerStyles}
`;

export const StyledToggle = styled.button`
    ${headerStyles}
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    outline: none;
    transition: background-color var(--motion-listitem-hover, 50ms ease);

    ${media.hover} {
        &:hover {
            background: var(--bg-subtle-primary-hover, #f6f7f9);
        }
    }

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledStatusIcon = styled.span<{ $isRunning: boolean }>`
    display: inline-flex;
    flex: 0 0 auto;

    ${({ $isRunning }) =>
        $isRunning &&
        css`
            animation: ${spin} 1s linear infinite;

            ${media.reducedMotion} {
                animation-duration: 4s;
            }
        `}
`;

export const StyledName = styled.span`
    flex: 1 1 auto;
    min-width: 0;
    font-weight: var(--font-weight-550, 550);
    overflow-wrap: anywhere;
`;

export const StyledMeta = styled.span`
    flex: 0 0 auto;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    line-height: var(--line-height-18px, 18px);
    font-variant-numeric: tabular-nums;
`;

export const StyledStatusText = styled.span`
    flex: 0 0 auto;
`;

export const StyledChevron = styled.span<{ $isOpen: boolean }>`
    flex: 0 0 auto;
    transform: rotate(${({ $isOpen }) => ($isOpen ? '180deg' : '0deg')});
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-4px, 4px) var(--spacing-12px, 12px)
        var(--spacing-12px, 12px);
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);
`;

export const StyledDetailLabel = styled.div`
    margin-bottom: var(--spacing-4px, 4px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    line-height: var(--line-height-18px, 18px);
`;

export const StyledCode = styled.pre.attrs({ role: 'region', tabIndex: 0 })`
    max-height: 240px;
    margin: 0;
    padding: var(--spacing-8px, 8px) var(--spacing-12px, 12px);
    overflow: auto;
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family-code, 'Fira Code', monospace);
    font-size: var(--font-size-14px, 14px);
    line-height: var(--line-height-20px, 20px);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledNoOutput = styled.div`
    color: var(--text-emphasis-secondary-default, #5b6271);
`;
