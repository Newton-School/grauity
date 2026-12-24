import { css, styled } from 'styled-components';

import { media, scaleIn, spacing } from '../../foundations';
import Chip from '../Chip';
import { TextFieldColors, TextFieldSize } from '../Form/TextField/types';
import { TAG_INPUT_SIZES } from './constants';

interface StyledTagInputBoxProps {
    $size: TextFieldSize;
    $color: TextFieldColors;
    $isDisabled: boolean;
    $isReadOnly: boolean;
    $hasTags: boolean;
}

export const StyledTagInput = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledTagInputField = styled.input`
    flex: 1 1 96px;
    box-sizing: border-box;
    min-width: 96px;
    height: var(--tag-height);
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    outline: none;

    &::placeholder {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        opacity: 1;
    }

    &:disabled {
        cursor: not-allowed;
    }
`;

export const StyledTagInputBox = styled.div<StyledTagInputBoxProps>`
    ${({ $size }) => {
        const { minHeight, tagHeight, fontSize, paddingX } =
            TAG_INPUT_SIZES[$size];
        const paddingY = `(${spacing(minHeight)} - ${spacing(
            tagHeight
        )}) / 2 - 1px`;
        return css<StyledTagInputBoxProps>`
            --tag-height: ${spacing(tagHeight)};
            min-height: ${spacing(minHeight)};
            padding: calc(${paddingY}) ${paddingX - 1}px calc(${paddingY})
                ${({ $hasTags }) =>
        $hasTags ? `calc(${paddingY} + 1px)` : `${paddingX - 1}px`};
            font-size: ${fontSize};
        `;
    }}
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-6px, 6px);
    box-sizing: border-box;
    width: 100%;
    border: 1px solid
        ${({ $color }) =>
        $color === 'brand'
            ? 'var(--border-moderate-primary-default, #c9cfd9)'
            : `var(--border-emphasis-${$color}-default, #c9cfd9)`};
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-primary-default, #ffffff);
    backdrop-filter: var(--backdrop-filter, none);
    color: var(--text-emphasis-primary-default, #16191d);
    font-weight: var(--font-weight-500, 500);
    line-height: 20px;
    cursor: text;
    transition: border-color var(--motion-control-press, 150ms ease-out),
        background-color var(--motion-control-press, 150ms ease-out);

    ${media.hover} {
        &:hover:not(:focus-within) {
            background: var(--bg-subtle-primary-hover, #f6f7f9);
        }
    }

    &[data-focused='true'] {
        border-color: ${({ $color }) =>
        `var(--border-emphasis-${$color}-default, #0673f9)`};
        outline: 2px solid
            ${({ $color }) => `var(--border-subtle-${$color}-default, #61a8ff)`};
    }

    ${({ $isDisabled, $isReadOnly }) =>
        ($isDisabled || $isReadOnly) &&
        css`
            background: var(--bg-subtle-secondary-default, #f6f7f9);
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
            cursor: not-allowed;
        `}
`;

export const StyledTagInputList = styled.ul`
    display: contents;
    margin: 0;
    padding: 0;
    list-style: none;

    & > li {
        display: flex;
        max-width: 100%;
        margin: 0;
        animation: ${scaleIn} var(--motion-popover-enter, 150ms ease-out) both;

        ${media.reducedMotion} {
            animation: none;
        }
    }
`;

export const StyledTag = styled(Chip)`
    box-sizing: border-box;
    max-width: 100%;
    height: var(--tag-height);
    max-height: none;
    padding: 0 var(--spacing-8px, 8px);
`;
