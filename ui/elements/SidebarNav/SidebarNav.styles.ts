import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    fadeInUp,
    focusRing,
    media,
    raisedSurface,
    spacing,
    SURFACES,
} from '../../foundations';

export const SIDEBAR_NAV_LINK_CLASS = 'ns-sidebar-nav-link';

export const ACTIVE_LINK_SELECTOR = `[data-active] > .${SIDEBAR_NAV_LINK_CLASS}`;

export const StyledSidebarNav = styled.nav<{
    $isCollapsed: boolean;
    $variant: 'plain' | 'raised';
}>`
    --glide-color: ${COMPONENT_COLORS.brand.wash};
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-20px, 20px);
    box-sizing: border-box;
    width: ${({ $isCollapsed }) => ($isCollapsed ? 'fit-content' : '100%')};
    padding: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans');

    ${({ $variant }) =>
        $variant === 'raised' &&
        css`
            ${raisedSurface}
            padding: var(--spacing-12px, 12px);
            border-radius: var(--corner-radius-12px, 12px);
        `}
`;

export const StyledSidebarNavFooter = styled.div`
    margin-top: auto;
`;

export const StyledSidebarNavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-2px, 2px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledSidebarNavItem = styled.li`
    margin: 0;

    & > ${StyledSidebarNavList} {
        position: relative;
        margin: var(--spacing-2px, 2px) 0 0 19px;
        padding-left: 11px;
        animation: ${fadeInUp} var(--motion-disclosure-enter, 200ms ease) both;

        &::before {
            content: '';
            position: absolute;
            top: var(--spacing-4px, 4px);
            bottom: var(--spacing-4px, 4px);
            left: 0;
            width: 1.5px;
            border-radius: var(--corner-radius-full, 9999px);
            background: var(--border-subtle-primary-default, #e1e5ea);
        }

        ${media.reducedMotion} {
            animation: none;
        }
    }
`;

export const StyledSidebarNavLabel = styled.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
`;

export const StyledSidebarNavDot = styled.span<{ $color: ComponentColor }>`
    position: absolute;
    top: 6px;
    right: 6px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $color }) =>
        COMPONENT_COLORS[$color === 'neutral' ? 'brand' : $color].solid};
    box-shadow: 0 0 0 2px ${SURFACES.raised};
`;

export const StyledSidebarNavInitial = styled.span`
    width: 20px;
    text-align: center;
    text-transform: uppercase;
`;

export const StyledSidebarNavChevron = styled.span<{ $isOpen: boolean }>`
    display: flex;
    flex: none;
    color: var(--text-emphasis-primary-disabled, #8c95a6);
    transform: rotate(${({ $isOpen }) => ($isOpen ? 90 : 0)}deg);
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledSidebarNavToggle = styled.button`
    position: absolute;
    top: 50%;
    right: 6px;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin: -12px 0 0;
    padding: 0;
    border: 0;
    border-radius: var(--corner-radius-4px, 4px);
    background: transparent;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition: background var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            background: ${SURFACES.track};
        }
    }

    &:focus-visible {
        ${focusRing}
    }

    &:disabled {
        background: transparent;
        cursor: not-allowed;
    }
`;

export const StyledSidebarNavRow = styled.div<{
    $isActive: boolean;
    $isCollapsed: boolean;
    $depth: number;
    $hasToggle: boolean;
}>`
    position: relative;

    .${SIDEBAR_NAV_LINK_CLASS} {
        display: flex;
        align-items: center;
        gap: var(--spacing-10px, 10px);
        box-sizing: border-box;
        width: 100%;
        min-height: ${({ $depth }) => spacing($depth > 0 ? 32 : 36)};
        margin: 0;
        padding: ${({ $isCollapsed }) => ($isCollapsed ? '0 8px' : '0 10px')};
        ${({ $hasToggle }) => $hasToggle && 'padding-right: 36px;'}
        border: 0;
        border-radius: var(--corner-radius-8px, 8px);
        background: transparent;
        color: var(--text-emphasis-secondary-default, #5b6271);
        font-family: inherit;
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-500, 500);
        line-height: var(--line-height-22px, 22px);
        text-decoration: none;
        cursor: pointer;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: background var(--motion-control-hover, 100ms ease),
            color var(--motion-control-hover, 100ms ease);

        ${media.hover} {
            &:hover {
                background: ${SURFACES.track};
                color: var(--text-emphasis-primary-default, #16191d);
            }
        }

        ${({ $isActive }) =>
        $isActive &&
            css`
                &,
                &:hover {
                    background: ${COMPONENT_COLORS.brand.subtle};
                    background: ${COMPONENT_COLORS.brand.wash};
                    color: ${COMPONENT_COLORS.brand.text};
                }

                [data-glide] &,
                [data-glide] &:hover {
                    background: transparent;
                }
            `}

        &:focus-visible {
            ${focusRing}
        }

        &:disabled,
        &[aria-disabled='true'] {
            background: transparent;
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        }
    }

    ${({ $isActive, $depth }) =>
        $isActive &&
        $depth > 0 &&
        css`
            &::before {
                content: '';
                position: absolute;
                top: var(--spacing-6px, 6px);
                bottom: var(--spacing-6px, 6px);
                left: -11px;
                z-index: 1;
                width: 2px;
                border-radius: var(--corner-radius-full, 9999px);
                background: ${COMPONENT_COLORS.brand.solid};
            }
        `}
`;

export const StyledSidebarNavGroupHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-8px, 8px);
    min-height: 24px;
    margin-bottom: var(--spacing-4px, 4px);
    padding: 0 10px;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 18px;
`;
