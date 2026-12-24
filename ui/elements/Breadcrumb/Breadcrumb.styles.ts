import { css, styled } from 'styled-components';

import { focusRing, media, SURFACES } from '../../foundations';

export const BREADCRUMB_LINK_CLASS = 'ns-breadcrumb-link';

const contentStyles = css`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-6px, 6px);
    box-sizing: border-box;
    min-height: 28px;
    padding: 0 var(--spacing-6px, 6px);
    border-radius: var(--corner-radius-8px, 8px);
    overflow-wrap: anywhere;
`;

export const StyledBreadcrumbList = styled.ol`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 var(--spacing-2px, 2px);
    margin: 0 calc(-1 * var(--spacing-6px, 6px));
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
    gap: var(--spacing-2px, 2px);
    margin: 0;
    color: var(--text-emphasis-secondary-default, #5b6271);

    .${BREADCRUMB_LINK_CLASS} {
        ${contentStyles}
        margin: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        text-align: inherit;
        text-decoration: none;
        cursor: pointer;
        outline: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--motion-control-hover, 100ms ease),
            background-color var(--motion-control-hover, 100ms ease);

        ${media.hover} {
            &:hover {
                background: ${SURFACES.track};
                color: var(--text-emphasis-primary-default, #16191d);
            }
        }

        &:focus-visible {
            ${focusRing}
        }
    }
`;

export const StyledBreadcrumbText = styled.span<{ $isCurrent: boolean }>`
    ${contentStyles}
    ${({ $isCurrent }) =>
        $isCurrent &&
        css`
            color: var(--text-emphasis-primary-default, #16191d);
            font-weight: var(--font-weight-550, 550);
        `}
`;

export const StyledBreadcrumbExpand = styled.button`
    justify-content: center;
    min-width: 28px;
`;

export const StyledBreadcrumbSeparator = styled.span`
    display: inline-flex;
    color: var(--text-emphasis-primary-disabled, #8c95a6);
`;
