import { styled } from 'styled-components';

import { fadeIn, scaleIn } from '../../foundations';

export const StyledCoachmarkLayer = styled.div`
    position: fixed;
    inset: 0;
    z-index: var(--z-index-overlay-hoc, 2000);
    outline: none;
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledHighlight = styled.div`
    position: fixed;
    border: 2px solid var(--border-emphasis-brand-default, #0673f9);
    border-radius: var(--corner-radius-8px, 8px);
    box-sizing: border-box;
    box-shadow: 0 0 0 9999px var(--alpha-overlay, #16191dcc);
    pointer-events: none;
    animation: ${fadeIn} var(--motion-popover-enter, 150ms ease);
`;

export const StyledCard = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    box-sizing: border-box;
    width: max-content;
    max-width: min(360px, calc(100vw - 16px));
    padding: var(--spacing-16px, 16px);
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-12px, 12px);
    background: var(--bg-subtle-primary-default, #ffffff);
    box-shadow: var(--elevation-dialog, 0px 8px 24px rgba(0, 0, 0, 0.25));
    color: var(--text-emphasis-primary-default, #16191d);
    animation: ${scaleIn} var(--motion-popover-enter, 150ms ease);
`;

export const StyledArrow = styled.div`
    position: absolute;
    box-sizing: border-box;
    width: 12px;
    height: 12px;
    border-radius: var(--corner-radius-2px, 2px);
    border: 0 solid var(--border-subtle-primary-default, #e1e5ea);
    background: var(--bg-subtle-primary-default, #ffffff);
    transform: rotate(45deg);

    &[data-side='top'] {
        border-width: 1px 0 0 1px;
    }

    &[data-side='right'] {
        border-width: 1px 1px 0 0;
    }

    &[data-side='bottom'] {
        border-width: 0 1px 1px 0;
    }

    &[data-side='left'] {
        border-width: 0 0 1px 1px;
    }
`;

export const StyledCardTitle = styled.div`
    margin-bottom: var(--spacing-4px, 4px);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-24px, 24px);
`;

export const StyledCardContent = styled.div`
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
    overflow-wrap: anywhere;
`;

export const StyledCardFooter = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin-top: var(--spacing-16px, 16px);
`;

export const StyledProgress = styled.span`
    margin-right: auto;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-18px, 18px);
    font-variant-numeric: tabular-nums;
`;
