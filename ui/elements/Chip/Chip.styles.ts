import { css, styled } from 'styled-components';

import { IconButton } from '../Button';
import {
    CHIP_FONT_SIZE_MAPPING,
    CHIP_VARIANT_STYLES_MAPPING,
} from './constants';
import {
    StyledChip,
    StyledChipDismissProps,
    StyledChipTextProps,
} from './types';

export const StyledChipDiv = styled.div<StyledChip>`
    display: flex;
    padding: 3px 6px;
    justify-content: center;
    align-items: center;
    gap: 4px;
    height: fit-content;
    width: fit-content;
    border-radius: var(--corner-radius-4px, 4px);
    font-family: var(--font-family, 'Mona Sans');
    font-style: normal;
    font-weight: var(--font-weight-semibold, 550);
    line-height: 120%;
    letter-spacing: 0.4px;

    ${({ $variant }) =>
        $variant &&
        css`
            ${CHIP_VARIANT_STYLES_MAPPING[$variant]};
        `}
    ${({ $size }) =>
        $size &&
        css`
            ${CHIP_FONT_SIZE_MAPPING[$size]}
        `}
    ${({ $hasBorder, $borderColor }) =>
        $hasBorder &&
        css`
            border: 1px solid;
            border-color: ${$borderColor};
        `}
    ${({ $textColor }) =>
        $textColor &&
        css`
            color: ${$textColor};
        `}
    ${({ $backgroundColor }) =>
        $backgroundColor &&
        css`
            background: ${$backgroundColor};
        `}
    ${({ $rounded }) =>
        $rounded &&
        css`
            border-radius: 100px;
        `}
    ${({ $iconPosition }) =>
        $iconPosition === 'right' &&
        css`
            flex-direction: row-reverse;
        `}
    ${({ $isInteractive }) =>
        $isInteractive &&
        css`
            position: relative;
        `}
`;

const centredTouchTarget = css`
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    min-width: 24px;
    min-height: 24px;
    transform: translate(-50%, -50%);
    border-radius: inherit;
`;

export const StyledChipAction = styled.button`
    display: flex;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: inherit;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: inherit;
    cursor: pointer;
    outline: none;

    &::after {
        ${centredTouchTarget}
    }

    &:hover:not([disabled])::after {
        background: currentColor;
        opacity: 0.08;
    }

    &:focus-visible:not([disabled])::after {
        background: none;
        opacity: 1;
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }

    &:disabled {
        cursor: not-allowed;
    }
`;

export const StyledChipDismiss = styled(IconButton)<StyledChipDismissProps>`
    position: relative;
    z-index: 1;
    color: inherit;
    order: ${({ $iconPosition }) => ($iconPosition === 'right' ? -1 : 0)};

    &::after {
        ${centredTouchTarget}
    }

    &:hover:not([disabled]) {
        background: none;
        opacity: 0.7;
    }

    &:focus-visible {
        opacity: 1;
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledChipText = styled.span<StyledChipTextProps>`
    --alignment-padding: 2px;

    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;

    ${({ $iconPosition }) => {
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
