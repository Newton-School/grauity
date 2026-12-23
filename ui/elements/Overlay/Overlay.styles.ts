import { m } from 'framer-motion';
import { css, styled } from 'styled-components';

import { StyledOverlayContentProps, StyledOverlayProps } from './types';

export const StyledOverlay = styled(m.div)<StyledOverlayProps>`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    @supports (height: 100dvh) {
        height: 100dvh;
        width: 100dvw;
    }
    z-index: var(--z-index-overlay-hoc, 2000);
    background: transparent;
    font-family: var(--font-family, 'Mona Sans');

    ${({ $shouldTintOverlay, $overlayColor }) =>
        $shouldTintOverlay &&
        css`
            background: ${$overlayColor || 'var(--alpha-overlay, #16191dcc)'};
        `}

    ${({ $shouldBlurOverlay }) =>
        $shouldBlurOverlay &&
        css`
            backdrop-filter: var(--backdrop-blur-8px);
        `}
`;

export const StyledOverlayContent = styled.div<StyledOverlayContentProps>`
    width: 100%;
    height: 100%;
    position: relative;
    top: ${({ $top }) => $top}px;
    left: ${({ $left }) => $left}px;
    ${({ $bottom }) =>
        $bottom &&
        css`
            bottom: ${$bottom}px;
        `}

    ${({ $shouldCenterContent }) =>
        $shouldCenterContent &&
        css`
            display: flex;
            justify-content: center;
            align-items: center;
        `}
`;

export const StyledOverlayContentChildren = styled.div`
    width: fit-content;
    height: fit-content;
    outline: none;
`;

export const StyledOverlayHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    gap: var(--spacing-12px, 12px);
    padding: var(--spacing-16px, 16px);
`;

export const StyledOverlayTitle = styled.h2`
    flex: 1;
    min-width: 0;
    margin: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-18px, 18px);
    font-weight: var(--font-weight-semibold, 550);
    line-height: var(--line-height-24px, 24px);
    overflow-wrap: anywhere;
`;
