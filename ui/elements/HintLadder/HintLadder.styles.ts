import { styled } from 'styled-components';

import { fadeInUp } from '../../foundations';

export const StyledHintLadder = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledLadderHeader = styled.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
    width: 100%;
`;

export const StyledLadderTitle = styled.span`
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-24px, 24px);
`;

export const StyledLadderCount = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-variant-numeric: tabular-nums;
`;

export const StyledItems = styled.ol`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledItem = styled.li`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-8px, 8px);
    padding: var(--spacing-12px, 12px);
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-secondary-default, #f6f7f9);
    outline: none;
    animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease);

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledItemIcon = styled.span`
    display: inline-flex;
    align-items: center;
    flex: 0 0 auto;
    height: var(--line-height-22px, 22px);
`;

export const StyledItemBody = styled.div`
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;

    pre {
        overflow-x: auto;
    }
`;

export const StyledItemTitle = styled.div`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledConfirm = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px) var(--spacing-12px, 12px);
    box-sizing: border-box;
    width: 100%;
    padding: var(--spacing-12px, 12px);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-warning-default, #fff1e5);
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledConfirmMessage = styled.span`
    flex: 1 1 200px;
`;

export const StyledConfirmActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
`;
