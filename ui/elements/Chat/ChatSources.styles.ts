import { styled } from 'styled-components';

import { media } from '../../foundations';

export const StyledChatSources = styled.section`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledSourceList = styled.ol`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledSource = styled.li`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    padding: var(--spacing-4px, 4px) 0;
`;

export const StyledSourceNumber = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    min-width: 20px;
    height: 20px;
    padding: 0 var(--spacing-4px, 4px);
    box-sizing: border-box;
    border-radius: var(--corner-radius-4px, 4px);
    background: var(--bg-subtle-tertiary-default, #edeff3);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    font-variant-numeric: tabular-nums;
`;

export const StyledSourceText = styled.div`
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: var(--font-size-14px, 14px);
    line-height: var(--line-height-20px, 20px);
    color: var(--text-emphasis-primary-default, #16191d);
    overflow-wrap: anywhere;
`;

export const StyledSourceLink = styled.a`
    border-radius: var(--corner-radius-2px, 2px);
    color: var(--text-emphasis-brand-default, #0673f9);
    font-weight: var(--font-weight-550, 550);
    text-decoration: none;
    outline: none;

    ${media.hover} {
        &:hover {
            text-decoration: underline;
        }
    }

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledSourceMeta = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    line-height: var(--line-height-18px, 18px);
`;
