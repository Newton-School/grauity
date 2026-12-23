import { css, styled } from 'styled-components';

import { StyledDivProps } from '../../../common/types';
import { StyledRangeInputContainerProps, StyledRangeInputProps } from './types';

export const StyledRangeInputContainer = styled.div<StyledRangeInputContainerProps>`
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: stretch;
    gap: 10px;
    width: ${({ $width }) => $width};
    height: 100%;
    min-height: 45px;
    font-family: var(--font-family, 'Mona Sans');
    --slider-color: var(--text-emphasis-primary-disabled, #8c95a6);
    --slider-filled-color: var(--text-emphasis-brand-default, #0673f9);
    color: var(--text-emphasis-primary-default, #16191d);

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            --slider-color: var(--border-moderate-primary-default, #c9cfd9);
            --slider-filled-color: var(--bg-emphasis-brand-disabled, #94c4ff);
            color: var(--text-emphasis-primary-disabled, #8c95a6);
        `}
`;

export const StyledRangeSliderSection = styled.div<StyledDivProps>`
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
`;

const thumbStyles = css`
    pointer-events: all;
    box-sizing: border-box;
    width: 20px;
    height: 20px;
    border: none;
    border-radius: 14px;
    background-color: var(--slider-filled-color);
    transition: transform var(--motion-duration-300ms, 300ms) ease;
`;

const thumbFocusStyles = css`
    outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
`;

export const StyledRangeInput = styled.input.attrs({
    type: 'range',
})<StyledRangeInputProps>`
    pointer-events: ${({ $isSingle }) => ($isSingle ? 'auto' : 'none')};
    position: absolute;
    -webkit-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
    border: none;
    border-radius: 14px;
    left: 0;
    top: calc(50% - 5px);
    width: 100%;
    outline: none;
    height: 5px;
    margin: 0;
    padding: 0;
    cursor: grab;
    background: ${({ $minThumb, $maxThumb }) => `
    linear-gradient(
      to right,
      var(--slider-color) ${$minThumb}%,
      var(--slider-filled-color) ${$minThumb}%,
      var(--slider-filled-color) ${$maxThumb}%,
      var(--slider-color) ${$maxThumb}%
    )
  `};

    &::-webkit-slider-thumb {
        -webkit-appearance: none;
        position: relative;
        z-index: 1;
        outline: 0;
        ${thumbStyles}
    }

    &::-moz-range-thumb {
        ${thumbStyles}
    }

    &::-moz-range-track {
        border: none;
        background: transparent;
    }

    &:active:not(:disabled) {
        cursor: grabbing;

        &::-webkit-slider-thumb {
            transform: scale(1.3);
        }

        &::-moz-range-thumb {
            transform: scale(1.3);
        }
    }

    &:focus-visible {
        &::-webkit-slider-thumb {
            ${thumbFocusStyles}
        }

        &::-moz-range-thumb {
            ${thumbFocusStyles}
        }
    }

    &:disabled {
        cursor: not-allowed;
    }
`;

export const StyledValuesContainer = styled.div<StyledDivProps>`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    margin-bottom: 5px;
`;
