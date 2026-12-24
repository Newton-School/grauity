import { css, styled } from 'styled-components';

import { focusRing, forcedFill, media } from '../../foundations';
import {
    StyledSwitchControlProps,
    StyledSwitchLabelProps,
    StyledSwitchRowProps,
} from './types';

const KNOB_STRETCH = 'var(--motion-distance-4px, 4px)';

const SWITCH_SIZE_MAPPING = {
    small: { width: '28px', height: '16px', knob: '12px' },
    medium: { width: '36px', height: '20px', knob: '16px' },
    large: { width: '44px', height: '24px', knob: '20px' },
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
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--text-emphasis-white-default, #ffffff);
    color: var(--neutral-700, #5b6271);
    box-shadow: 0 1px 3px rgba(22, 25, 29, 0.28), 0 0 1px rgba(22, 25, 29, 0.24);
    transition: transform var(--motion-duration-250ms, 250ms)
            var(--motion-spring-standard, ease-out),
        width var(--motion-lift, 250ms ease-out);

    ${media.reducedMotion} {
        transition: none;
    }

    ${forcedFill('ButtonText')}
`;

export const StyledSwitchTrack = styled.span`
    position: absolute;
    inset: 0;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--text-emphasis-primary-disabled, #8c95a6);
    box-shadow: inset 0 1px 2px rgba(22, 25, 29, 0.16);
    transition: background-color var(--motion-lift, 250ms ease-out);
    pointer-events: none;

    ${media.forcedColors} {
        outline: 1px solid ButtonText;
    }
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
        box-shadow: inset 0 1px 2px rgba(22, 25, 29, 0.16),
            0px 0px var(--solid-glow, 0px)
                color-mix(
                    in srgb,
                    var(--bg-emphasis-brand-default, #0673f9)
                        var(--solid-glow-strength, 0%),
                    transparent
                );
        ${forcedFill()}
    }

    &:checked + ${StyledSwitchTrack} ${StyledSwitchKnob} {
        color: var(--brand-500, #0673f9);
    }

    &:focus-visible + ${StyledSwitchTrack} {
        ${focusRing}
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

            ${StyledSwitchInput}:active:not(:disabled, [aria-disabled='true'])
            + ${StyledSwitchTrack}
                ${StyledSwitchKnob} {
                width: calc(${knob} + ${KNOB_STRETCH});
            }

            ${StyledSwitchInput}:active:checked:not(
                    :disabled,
                    [aria-disabled='true']
                )
            + ${StyledSwitchTrack}
                ${StyledSwitchKnob} {
                transform: translateX(
                    calc(${width} - ${height} - ${KNOB_STRETCH})
                );
            }
        `;
    }}
`;
