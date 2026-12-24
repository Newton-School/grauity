import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

import {
    cascade,
    COMPONENT_COLORS,
    ELEVATIONS,
    focusRing,
    radius,
    spacing,
    SURFACES,
} from '../../foundations';

const secondaryColor = 'var(--text-emphasis-secondary-default, #5b6271)';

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
    gap: 1px;
    box-sizing: border-box;
    min-width: 208px;
    max-width: min(320px, calc(100vw - 16px));
    padding: var(--spacing-6px, 6px);
    border: 1px solid ${SURFACES.line};
    border-radius: var(--corner-radius-12px, 12px);
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: ${ELEVATIONS.popover};
    overflow-y: auto;
    outline: none;

    ${cascade('& > [role^="menuitem"]', 18)}
`;

export const StyledMenuHeader = styled.div`
    margin: 0 calc(-1 * var(--spacing-6px, 6px)) var(--spacing-6px, 6px);
    padding: var(--spacing-8px, 8px) var(--spacing-16px, 16px)
        var(--spacing-12px, 12px);
    border-bottom: 1px solid ${SURFACES.line};
`;

export const StyledMenuFooter = styled.div`
    margin: var(--spacing-6px, 6px) calc(-1 * var(--spacing-6px, 6px)) 0;
    padding: var(--spacing-12px, 12px) var(--spacing-16px, 16px)
        var(--spacing-8px, 8px);
    border-top: 1px solid ${SURFACES.line};
`;

export const StyledMenuGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`;

export const StyledMenuGroupLabel = styled.div`
    padding: var(--spacing-8px, 8px) var(--spacing-10px, 10px)
        var(--spacing-4px, 4px);
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 16px;
`;

export const StyledMenuDivider = styled.div`
    flex: none;
    height: 1px;
    margin: var(--spacing-6px, 6px) calc(-1 * var(--spacing-6px, 6px));
    background: ${SURFACES.line};
`;

export const StyledMenuItem = styled.div<{
    $isDanger: boolean;
    $isDisabled: boolean;
}>`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-10px, 10px);
    box-sizing: border-box;
    min-height: ${spacing(36)};
    padding: 7px var(--spacing-10px, 10px);
    border-radius: var(--corner-radius-8px, 8px);
    color: var(--text-emphasis-primary-default, #16191d);
    cursor: pointer;
    user-select: none;
    outline: none;
    -webkit-tap-highlight-color: transparent;

    & > i {
        color: ${secondaryColor};
        transition: color var(--motion-control-hover, 100ms ease);
    }

    &:hover > i,
    &:focus > i {
        color: inherit;
    }

    &[aria-expanded='true'] {
        background: ${SURFACES.track};
    }

    &:focus-visible {
        z-index: 1;
        ${focusRing}
    }

    ${({ $isDanger }) =>
        $isDanger &&
        css`
            color: ${COMPONENT_COLORS.error.text};

            & > i {
                color: inherit;
            }
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;

            & > i {
                color: inherit;
            }
        `}
`;

export const StyledMenuItemContent = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
`;

export const StyledMenuItemLabel = styled.div`
    overflow: hidden;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: 20px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledMenuItemDescription = styled.div<{ $isDisabled: boolean }>`
    text-wrap: pretty;
    overflow: hidden;
    color: ${({ $isDisabled }) => ($isDisabled ? 'inherit' : secondaryColor)};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 16px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledMenuItemTrailing = styled.span`
    display: flex;
    flex: none;
    justify-content: center;
    width: 16px;
    margin-right: -2px;
    color: ${secondaryColor};
`;

export const StyledMenuCheckbox = styled.span<{
    $isChecked: boolean;
    $isDisabled: boolean;
}>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 16px;
    height: 16px;
    border: 1.5px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: ${radius(4)};
    color: var(--text-emphasis-white-default, #ffffff);

    ${({ $isChecked }) =>
        $isChecked &&
        css`
            border-color: transparent;
            background: ${COMPONENT_COLORS.brand.solid};
        `}

    ${({ $isDisabled }) => $isDisabled && 'opacity: 0.5;'}
`;

export const StyledMenuShortcut = styled.span`
    flex: none;
    margin-left: var(--spacing-16px, 16px);
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 16px;

    [aria-disabled='true'] > & {
        color: inherit;
    }
`;
