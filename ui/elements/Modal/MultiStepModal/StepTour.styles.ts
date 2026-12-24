import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ELEVATIONS,
    media,
    SURFACES,
} from '../../../foundations';

const ARROW_OFFSET = '-7px';

const cardEnter = keyframes`
    from {
        opacity: 0;
        transform: translateY(6px) scale(0.98);
    }
`;

export const StyledTourHighlight = styled.div`
    position: fixed;
    box-sizing: border-box;
    border-radius: var(--corner-radius-8px, 8px);
    box-shadow: 0 0 0 2px ${COMPONENT_COLORS.brand.solid},
        0 0 0 9999px var(--bg-subtle-alpha-overlay, #16191dcc);
    pointer-events: none;
`;

export const StyledTourCard = styled.div<{
    $isCentered: boolean;
    $width: string;
    $padding: string;
}>`
    position: fixed;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    width: min(${({ $width }) => $width}, calc(100vw - 16px));
    max-height: calc(100vh - 16px);
    padding: ${({ $padding }) => $padding};
    border: 1px solid ${SURFACES.line};
    border-radius: var(--corner-radius-12px, 12px);
    background: ${SURFACES.raised};
    box-shadow: ${ELEVATIONS.popover};
    color: var(--text-emphasis-primary-default, #16191d);
    animation: ${cardEnter} 300ms 120ms
        var(--motion-ease-enter, cubic-bezier(0.23, 1, 0.32, 1)) backwards;

    ${({ $isCentered }) =>
        $isCentered &&
        css`
            top: 50%;
            left: 50%;
            translate: -50% -50%;
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledTourArrow = styled.div`
    position: absolute;
    box-sizing: border-box;
    width: 12px;
    height: 12px;
    border: 0 solid ${SURFACES.line};
    border-radius: 2px;
    background: ${SURFACES.raised};
    transform: rotate(45deg);

    &[data-side='top'] {
        top: ${ARROW_OFFSET};
        border-width: 1px 0 0 1px;
    }

    &[data-side='right'] {
        right: ${ARROW_OFFSET};
        border-width: 1px 1px 0 0;
    }

    &[data-side='bottom'] {
        bottom: ${ARROW_OFFSET};
        border-width: 0 1px 1px 0;
    }

    &[data-side='left'] {
        left: ${ARROW_OFFSET};
        border-width: 0 0 1px 1px;
    }
`;

export const StyledTourMain = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    overflow: auto;
`;

export const StyledTourBanner = styled.div`
    overflow: hidden;
    margin-bottom: var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-8px, 8px);

    img,
    video {
        display: block;
        width: 100%;
    }
`;

export const StyledTourTitle = styled.h2<{ $hasCloseButton: boolean }>`
    margin: 0;
    padding-right: ${({ $hasCloseButton }) => ($hasCloseButton ? '32px' : 0)};
    color: inherit;
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-600, 600);
    line-height: 24px;
`;

export const StyledTourDescription = styled.div`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: 22px;
    white-space: pre-line;
`;

export const StyledTourClose = styled.div`
    position: absolute;
    top: var(--spacing-12px, 12px);
    right: var(--spacing-12px, 12px);
`;

export const StyledTourFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--spacing-8px, 8px);
`;

export const StyledTourProgress = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin-right: auto;
`;

export const StyledTourDot = styled.span<{ $active: boolean }>`
    width: ${({ $active }) => ($active ? '16px' : '6px')};
    height: 6px;
    border-radius: 3px;
    background: ${({ $active }) =>
        $active
            ? COMPONENT_COLORS.brand.solid
            : 'var(--border-moderate-primary-default, #c9cfd9)'};
`;
