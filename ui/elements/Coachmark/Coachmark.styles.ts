import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ELEVATIONS,
    fadeIn,
    IconAlign,
    iconLayout,
    IconPosition,
    media,
    radius,
    scaleIn,
    SURFACES,
} from '../../foundations';

const LINE = 'var(--border-subtle-surface-default, rgba(22, 25, 29, 0.09))';

export const StyledCoachmarkLayer = styled.div`
    position: fixed;
    inset: 0;
    z-index: var(--z-index-overlay-hoc, 2000);
    outline: none;
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledHighlight = styled.div<{ $showOverlay: boolean }>`
    position: fixed;
    box-sizing: border-box;
    box-shadow: 0 0 0 2px ${COMPONENT_COLORS.brand.solid},
        0 0 0 6px
            color-mix(in srgb, ${COMPONENT_COLORS.brand.solid} 36%, transparent)
            ${({ $showOverlay }) =>
        $showOverlay && ', 0 0 0 9999px rgba(11, 12, 14, 0.62)'};
    pointer-events: none;
    animation: ${fadeIn} var(--motion-modal-enter, 250ms ease);
`;

export const StyledCard = styled.div<{ $width?: string }>`
    position: fixed;
    top: 0;
    left: 0;
    box-sizing: border-box;
    width: ${({ $width }) => $width ?? 'max-content'};
    min-width: min(280px, calc(100vw - 16px));
    max-width: min(${({ $width }) => $width ?? '340px'}, calc(100vw - 16px));
    border: 1px solid ${LINE};
    border-radius: ${radius(12)};
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: ${ELEVATIONS.dialog};
    color: var(--text-emphasis-primary-default, #16191d);
    animation: ${scaleIn} var(--motion-popover-enter, 150ms ease);
`;

export const StyledArrow = styled.div`
    position: absolute;
    box-sizing: border-box;
    width: 14px;
    height: 14px;
    border: 0 solid ${LINE};
    border-radius: 3px;
    background: ${SURFACES.overlay};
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

export const StyledCardMedia = styled.div`
    position: relative;
    margin: var(--spacing-8px, 8px) var(--spacing-8px, 8px) 0;
    overflow: hidden;
    border-radius: ${radius(4)};
    background: ${SURFACES.sunken};

    img,
    video {
        display: block;
        width: 100%;
    }
`;

export const StyledCardMain = styled.div<{
    $iconPosition: IconPosition;
    $iconAlign: IconAlign;
}>`
    ${({ $iconPosition, $iconAlign }) => iconLayout($iconPosition, $iconAlign)}
    position: relative;
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-16px, 16px) var(--spacing-16px, 16px) 0;
`;

export const StyledCardText = styled.div`
    flex: 1;
    min-width: 0;
`;

export const StyledCardTitle = styled.div`
    margin-bottom: var(--spacing-2px, 2px);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
`;

export const StyledCardContent = styled.div<{ $hasTitle: boolean }>`
    color: ${({ $hasTitle }) =>
        $hasTitle
            ? 'var(--text-emphasis-secondary-default, #5b6271)'
            : 'inherit'};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: 22px;
    overflow-wrap: anywhere;
`;

export const StyledCardClose = styled.div`
    flex: none;
    margin: -6px -6px 0 0;
`;

export const StyledCardFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    padding: var(--spacing-16px, 16px) var(--spacing-12px, 12px)
        var(--spacing-12px, 12px) var(--spacing-16px, 16px);
`;

export const StyledProgress = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-6px, 6px);
    margin-right: auto;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 18px;
`;

export const StyledProgressDot = styled.span<{
    $state: 'done' | 'current' | 'next';
}>`
    width: 6px;
    height: 6px;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--border-moderate-primary-default, #c9cfd9);

    ${({ $state }) =>
        $state === 'done' &&
        css`
            background: color-mix(
                in srgb,
                ${COMPONENT_COLORS.brand.solid} 45%,
                transparent
            );
        `}

    ${({ $state }) =>
        $state === 'current' &&
        css`
            width: 18px;
            background: ${COMPONENT_COLORS.brand.solid};
        `}

    ${media.reducedMotion} {
        transition: none;
    }
`;
