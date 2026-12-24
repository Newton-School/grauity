import { css, styled } from 'styled-components';

import {
    SOLID_SHEEN,
    SOLID_TEXT_GLOW,
    solidFill,
    solidShadow,
    surfaceBackdrop,
    whenLook,
} from '../../foundations';
import {
    BUTTON_SIZE_STYLES_MAPPING,
    ICON_BUTTON_SIZE_STYLES_MAPPING,
    TEXT_BUTTON_SIZE_TO_STYLE_MAPPING,
} from './constants';
import { ButtonContentProps, StyledButtonComponentProps } from './types';
import { getButtonStyles, getHoverColor, getSolidColor } from './utils';

export const StyledButton = styled.button<StyledButtonComponentProps>`
    font-size: var(--font-size-14px, 14px);
    border-radius: var(--corner-radius-8px, 8px);
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--font-weight-semibold, 600);
    font-family: var(--font-family, 'Mona Sans');
    border: none;
    outline: none;
    cursor: pointer;
    width: max-content;
    gap: var(--spacing-8px, 8px);
    transform-origin: center;

    ${({ $isIconButton }) =>
        !$isIconButton &&
        css`
            --line-height: var(--font-size-14px, 14px);
            --font-size: var(--font-size-14px, 14px);
            --alignment-padding: var(--spacing-8px, 8px);
        `}

    ${({ $variant, $color, $isInert }) =>
        $variant &&
        getButtonStyles({
            variant: $variant,
            color: $color,
            isInert: $isInert,
        })}

    ${({ $variant, $color, $isInert }) =>
        $variant === 'primary' &&
        !$isInert &&
        whenLook(css`
            &:not(:disabled) {
                background-image: ${SOLID_SHEEN};
                box-shadow: ${solidShadow(getSolidColor($color))};
            }

            ${$color !== 'neutral' &&
            css`
                &:not(:disabled) {
                    background-color: ${solidFill(getSolidColor($color))};
                    text-shadow: ${SOLID_TEXT_GLOW};
                }

                &:hover:not(:disabled) {
                    background-color: ${solidFill(getHoverColor($color))};
                }
            `}
        `)}

    ${({ $variant }) =>
        ($variant === 'primary' || $variant === 'secondary') && surfaceBackdrop}

    ${({ $showAnimationOnClick, $isInert }) =>
        $showAnimationOnClick &&
        !$isInert &&
        css`
            &:active:not([disabled]) {
                transform: scale(0.95);
            }
        `}

    ${({ as, href, $isInert }) =>
        (as || href) &&
        css`
            box-sizing: border-box;
            text-decoration: none;
            ${$isInert && 'cursor: not-allowed;'}
        `}

    &:disabled {
        cursor: not-allowed;
    }

    ${({ $size, $isIconButton }) => {
        if (!$isIconButton) {
            return css`
                ${BUTTON_SIZE_STYLES_MAPPING[$size]}
            `;
        }

        return css`
            ${ICON_BUTTON_SIZE_STYLES_MAPPING[$size]}
        `;
    }}

    ${({ $variant, $size }) =>
        $variant === 'text' &&
        css`
            padding: 0;
            height: unset;
            width: unset;
            min-height: unset;
            min-width: unset;
            border-radius: var(--corner-radius-4px, 4px);

            ${TEXT_BUTTON_SIZE_TO_STYLE_MAPPING[$size]}
        `}

    ${({ $fullWidth }) =>
        $fullWidth &&
        css`
            width: 100%;
        `}

    ${({ $isLoading }) =>
        $isLoading &&
        css`
            cursor: progress;
        `}

    ${({ $iconPosition }) =>
        $iconPosition === 'right' &&
        css`
            flex-direction: row-reverse;
        `}

    transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out,
        border 0.2s ease-in-out, outline 0.2s ease-in-out,
        transform 0.2s ease-in-out;
`;

export const StyledButtonContent = styled.div<ButtonContentProps>`
    display: flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    font-size: var(--font-size);
    font-weight: var(--font-weight-semibold, 600);
    letter-spacing: 0.4px;
    line-height: var(--line-height);
    max-width: 100%;

    // Padding for visual alignment when button has an icon.
    // This ensures that when icon is present on one side, the text looks visually even.
    ${({ $iconPosition, $variant }) => {
        if ($variant === 'text') {
            return null;
        }
        if ($iconPosition === 'right') {
            return css`
                padding-left: var(--alignment-padding);
            `;
        }
        if ($iconPosition === 'left') {
            return css`
                padding-right: var(--alignment-padding);
            `;
        }
        return '';
    }}
`;
