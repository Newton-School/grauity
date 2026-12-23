import { css, styled } from 'styled-components';

export const BREADCRUMB_LINK_CLASS = 'ns-breadcrumb-link';

const contentStyles = css`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    min-height: 24px;
    border-radius: var(--corner-radius-4px, 4px);
    overflow-wrap: anywhere;
`;

export const StyledBreadcrumbList = styled.ol`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin: 0;
    padding: 0;
    list-style: none;
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledBreadcrumbItem = styled.li`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin: 0;
    color: var(--text-emphasis-secondary-default, #5b6271);

    .${BREADCRUMB_LINK_CLASS} {
        ${contentStyles}
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        text-align: inherit;
        text-decoration: none;
        cursor: pointer;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--motion-control-hover, 100ms ease);

        &:hover {
            color: var(--text-emphasis-brand-default, #0673f9);
        }

        &:focus-visible {
            outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        }
    }
`;

export const StyledBreadcrumbText = styled.span<{ $isCurrent: boolean }>`
    ${contentStyles}
    ${({ $isCurrent }) =>
        $isCurrent && 'color: var(--text-emphasis-primary-default, #16191d);'}
`;

export const StyledBreadcrumbExpand = styled.button`
    justify-content: center;
    min-width: 24px;
`;
