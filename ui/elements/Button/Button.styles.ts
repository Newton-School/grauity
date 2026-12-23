import { css, styled } from 'styled-components';

import {
    BUTTON_SIZE_STYLES_MAPPING,
    ICON_BUTTON_SIZE_STYLES_MAPPING,
    TEXT_BUTTON_SIZE_TO_STYLE_MAPPING,
} from './constants';
import { ButtonContentProps, StyledButtonComponentProps } from './types';
import { getButtonStyles } from './utils';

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

    ${({ $showAnimationOnClick, $isInert }) =>
        $showAnimationOnClick &&
        !$isInert &&
        css`
            &:active:not([disabled]) {
                transform: scale(var(--motion-press-scale, 0.97));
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

    transition: background-color var(--motion-control-hover, 100ms ease),
        color var(--motion-control-hover, 100ms ease),
        border-color var(--motion-control-hover, 100ms ease),
        outline 0.2s ease-in-out,
        transform var(--motion-control-press, 150ms ease-out);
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
