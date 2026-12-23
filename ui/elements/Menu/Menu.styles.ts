import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

export const StyledMenuRoot = styled.div`
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledMenu = styled(m.div)`
    position: fixed;
    top: 0;
    left: 0;
    z-index: calc(var(--z-index-overlay-hoc, 2000) + 1);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    box-sizing: border-box;
    min-width: 200px;
    max-width: min(320px, calc(100vw - 16px));
    padding: var(--spacing-12px, 12px);
    border: 1px solid var(--border-subtle-primary-default, #e1e5ea);
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    overflow-y: auto;
    outline: none;
`;

export const StyledMenuGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
`;

export const StyledMenuItem = styled.div<{
    $isDanger: boolean;
    $isDisabled: boolean;
}>`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    padding: var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-4px, 4px);
    color: var(--text-emphasis-primary-default, #16191d);
    cursor: pointer;
    user-select: none;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition: background var(--motion-listitem-hover, 50ms ease);

    ${({ $isDanger }) =>
        $isDanger && 'color: var(--text-emphasis-error-default, #d22d3a);'}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        `}

    &:hover,
    &[aria-expanded='true'] {
        background: var(--bg-subtle-primary-hover, #f6f7f9);
    }

    &:focus-visible {
        z-index: 1;
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledMenuShortcut = styled.span`
    flex: none;
    margin-left: var(--spacing-16px, 16px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-14px, 14px);
    letter-spacing: 0.4px;

    [aria-disabled='true'] > & {
        color: inherit;
    }
`;
