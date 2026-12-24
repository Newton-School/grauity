import { css, styled } from 'styled-components';

import { getTextFieldStyles } from '../TextField/utils';
import { TEXT_AREA_SIZE_STYLES_MAPPING } from './constant';
import { StyledTextAreaComponentProps } from './types';

export const StyledTextAreaFieldContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    position: relative;
    font-family: var(--font-family);
    box-sizing: border-box;
`;

export const StyledTextArea = styled.textarea<StyledTextAreaComponentProps>`
    border-radius: var(--corner-radius-8px, 8px);
    color: var(--text-emphasis-primary-default, #16191d);
    border-radius: var(--corner-radius-8px, 8px);
    color-scheme: var(--color-scheme, light);
    box-sizing: border-box;
    background: var(--bg-subtle-primary-default, #fff);
    backdrop-filter: var(--backdrop-filter, none);
    border: 1px solid var(--border-moderate-primary-default, #c9cfd9);
    font-family: var(--font-family);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-26px, 26px);
    letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    font-size: var(--font-size-16px, 16px);
    color: var(--text-emphasis-primary-default, #16191d);
    transition: border-color var(--motion-duration-150ms, 150ms) ease-in-out,
        background-color var(--motion-duration-150ms, 150ms) ease-in-out,
        outline var(--motion-duration-200ms, 200ms) ease-in-out;
    outline: 0px solid transparent;

    ${({ $size }) =>
        $size &&
        css`
            ${TEXT_AREA_SIZE_STYLES_MAPPING[$size]}
        `};

    &:hover {
        background: var(--bg-subtle-primary-hover, #f6f7f9);
    }

    ${({ $shouldAutoResize }) =>
        $shouldAutoResize &&
        css`
            resize: none;
        `}

    ${({ $color }) => $color && getTextFieldStyles($color)}

    &::placeholder {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        opacity: 1;
    }

    &:disabled {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        background: var(--bg-subtle-secondary-default, #f6f7f9);
        cursor: not-allowed;
    }

    &:read-only:not(:disabled) {
        color: var(--text-emphasis-primary-default, #16191d);
        background: var(--bg-subtle-secondary-default, #f6f7f9);
    }

    &[readonly] {
        color: var(--text-emphasis-primary-default, #16191d);
        background: var(--bg-subtle-secondary-default, #f6f7f9);
    }
`;
