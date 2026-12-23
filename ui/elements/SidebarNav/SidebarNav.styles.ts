import { css, styled } from 'styled-components';

export const SIDEBAR_NAV_LINK_CLASS = 'ns-sidebar-nav-link';

export const StyledSidebarNav = styled.nav<{ $isCollapsed: boolean }>`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    box-sizing: border-box;
    width: ${({ $isCollapsed }) => ($isCollapsed ? 'fit-content' : '100%')};
    padding: var(--spacing-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledSidebarNavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledSidebarNavItem = styled.li`
    margin: 0;

    & > ${StyledSidebarNavList} {
        margin-top: var(--spacing-4px, 4px);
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

export const StyledSidebarNavBadge = styled.span`
    flex: none;
    padding: 0 6px;
    border-radius: var(--corner-radius-4px, 4px);
    background: var(--bg-subtle-tertiary-default, #edeff3);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledSidebarNavDot = styled.span`
    position: absolute;
    top: 6px;
    right: 6px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--bg-emphasis-brand-default, #0673f9);
`;

export const StyledSidebarNavInitial = styled.span`
    width: 20px;
    text-align: center;
    text-transform: uppercase;
`;

export const StyledSidebarNavChevron = styled.span<{ $isOpen: boolean }>`
    display: flex;
    flex: none;
    transform: rotate(${({ $isOpen }) => ($isOpen ? 90 : 0)}deg);
    transition: transform var(--motion-disclosure-enter, 200ms ease);

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const StyledSidebarNavRow = styled.div<{
    $isActive: boolean;
    $isCollapsed: boolean;
    $depth: number;
}>`
    position: relative;

    .${SIDEBAR_NAV_LINK_CLASS} {
        display: flex;
        align-items: center;
        gap: var(--spacing-8px, 8px);
        box-sizing: border-box;
        width: 100%;
        min-height: 40px;
        margin: 0;
        padding: 0 10px;
        padding-left: ${({ $depth, $isCollapsed }) =>
        $isCollapsed ? 10 : 10 + $depth * 28}px;
        border: 0;
        border-radius: var(--corner-radius-8px, 8px);
        background: transparent;
        color: var(--text-emphasis-secondary-default, #5b6271);
        font-family: inherit;
        font-size: var(--font-size-14px, 14px);
        font-weight: var(--font-weight-600, 600);
        line-height: var(--line-height-22px, 22px);
        text-decoration: none;
        cursor: pointer;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: background var(--motion-control-hover, 100ms ease),
            color var(--motion-control-hover, 100ms ease);

        &:hover {
            background: var(--bg-subtle-primary-hover, #f6f7f9);
            color: var(--text-emphasis-primary-default, #16191d);
        }

        ${({ $isActive }) =>
        $isActive &&
            css`
                &,
                &:hover {
                    background: var(--bg-subtle-brand-default, #e5f1ff);
                    color: var(--text-emphasis-brand-default, #0673f9);
                }
            `}

        &:focus-visible {
            outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        }

        &:disabled,
        &[aria-disabled='true'] {
            background: transparent;
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        }
    }
`;

export const StyledSidebarNavGroupLabel = styled.div`
    margin-bottom: var(--spacing-4px, 4px);
    padding: var(--spacing-8px, 8px) 10px;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: 11px;
    font-weight: var(--font-weight-550, 550);
    line-height: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
`;
