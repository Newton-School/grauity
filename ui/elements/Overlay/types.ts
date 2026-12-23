import React from 'react';

import { StyledDivProps } from '../../../common/types';

export interface OverlayProps {
    /**
     * Content to be displayed inside the Overlay.
     */
    children?: React.ReactNode;

    /**
     * Callback to be called when the overlay is clicked.
     */
    onOverlayClick?: () => void;

    /**
     * Flag to determine if the body scroll should be disabled.
     * @default true
     */
    shouldDisableScroll?: boolean;

    /**
     * Flag to determine if the overlay should be tinted
     * @default false
     */
    shouldTintOverlay?: boolean;

    /**
     * Flag to determine if the overlay should be blurred
     * @default false
     */
    shouldBlurOverlay?: boolean;

    /**
     * Color of the overlay
     * @default 'var(--alpha-overlay, #16191dcc)'
     */
    overlayColor?: string;

    /**
     * Flag to determine if the content should be centered
     * @default false
     */
    shouldCenterContent?: boolean;

    /**
     * Duration in seconds for the overlay animation
     */
    animationDuration?: number;

    /**
     * Additional className to be passed to the Overlay
     */
    className?: string;

    /**
     * The custom position of the overlay
     * @default { top: 0, left: 0 }
     */
    position?: {
        top?: number;
        left?: number;
        bottom?: number;
    };

    /**
     * Additional styles to be passed to the overlay
     * @default {}
     */
    style?: React.CSSProperties;

    /**
     * Should focus on the first element in the overlay
     * @default true
     */
    shouldFocusOnFirstElement?: boolean;

    exitAnimationDuration?: number;

    shouldTrapFocus?: boolean;

    shouldReturnFocus?: boolean;
}

export interface StyledOverlayProps extends StyledDivProps {
    $shouldTintOverlay?: boolean;
    $shouldBlurOverlay?: boolean;
    $overlayColor?: string;
}

export interface StyledOverlayContentProps extends StyledDivProps {
    $top: number;
    $bottom: number;
    $left: number;
    $shouldCenterContent?: boolean;
}
