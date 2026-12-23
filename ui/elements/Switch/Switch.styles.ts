import { css, styled } from 'styled-components';

import {
    StyledSwitchControlProps,
    StyledSwitchLabelProps,
    StyledSwitchRowProps,
} from './types';

const SWITCH_SIZE_MAPPING = {
    small: { width: '22px', height: '12px', knob: '8px' },
    medium: { width: '28px', height: '16px', knob: '12px' },
    large: { width: '36px', height: '20px', knob: '16px' },
};

export const StyledSwitch = styled.div`
    display: inline-flex;
    flex-direction: column;
    gap: var(--spacing-5px, 5px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledSwitchRow = styled.div<StyledSwitchRowProps>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: ${({ $labelPosition }) =>
        $labelPosition === 'left' ? 'row-reverse' : 'row'};
    gap: var(--spacing-8px, 8px);
`;

export const StyledSwitchLabel = styled.label<StyledSwitchLabelProps>`
    flex: 1;
    color: ${({ $isDisabled }) =>
        $isDisabled
            ? 'var(--text-emphasis-primary-disabled, #8c95a6)'
            : 'var(--text-emphasis-primary-default, #16191d)'};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
    letter-spacing: var(--letter-spacing-ls-30, 0.1px);
    cursor: ${({ $isDisabled }) => ($isDisabled ? 'not-allowed' : 'pointer')};
`;

export const StyledSwitchKnob = styled.span`
    position: absolute;
    top: 2px;
    left: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--text-emphasis-white-default, #ffffff);
    box-shadow: var(--elevation-raised, 0px 1px 4px 0px rgba(51, 51, 51, 0.12));
    transition: transform var(--motion-control-press, 150ms ease-out);
`;

export const StyledSwitchTrack = styled.span`
    position: absolute;
    inset: 0;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--text-emphasis-primary-disabled, #8c95a6);
    transition: background-color var(--motion-control-hover, 100ms ease);
    pointer-events: none;
`;

export const StyledSwitchInput = styled.input`
    position: absolute;
    inset: -6px;
    width: calc(100% + 12px);
    height: calc(100% + 12px);
    margin: 0;
    opacity: 0;
    cursor: pointer;

    &:checked + ${StyledSwitchTrack} {
        background: var(--bg-emphasis-brand-default, #0673f9);
    }

    &:focus-visible + ${StyledSwitchTrack} {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }

    &:disabled {
        cursor: not-allowed;
    }

    &:disabled + ${StyledSwitchTrack} {
        opacity: 0.5;
    }

    &[aria-disabled='true'] {
        cursor: progress;
    }
`;

export const StyledSwitchControl = styled.span<StyledSwitchControlProps>`
    position: relative;
    flex-shrink: 0;

    ${({ $size }) => {
        const { width, height, knob } = SWITCH_SIZE_MAPPING[$size];
        return css`
            width: ${width};
            height: ${height};

            ${StyledSwitchKnob} {
                width: ${knob};
                height: ${knob};
            }

            ${StyledSwitchInput}:checked
            + ${StyledSwitchTrack}
                ${StyledSwitchKnob} {
                transform: translateX(calc(${width} - ${height}));
            }
        `;
    }}
`;
