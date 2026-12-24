import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { HelpMessage } from '../Form/HelpMessage';
import IconSwap from '../IconSwap';
import Spinner from '../Spinner';
import { configureSwitch, useSwitchSlot } from './config';
import {
    StyledSwitch,
    StyledSwitchControl,
    StyledSwitchInput,
    StyledSwitchKnob,
    StyledSwitchLabel,
    StyledSwitchRow,
    StyledSwitchTrack,
} from './Switch.styles';
import { SwitchProps } from './types';

const Switch = forwardRef<HTMLInputElement, SwitchProps>((props, ref) => {
    const {
        id,
        name,
        value,
        label,
        labelPosition = 'right',
        helpMessage,
        size = 'medium',
        isChecked,
        defaultChecked = false,
        isDisabled = false,
        loading = false,
        checkedIcon,
        uncheckedIcon,
        onChange,
        ariaLabel,
        ...rest
    } = props;
    const slot = useSwitchSlot();

    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const [isOn, setIsOn] = useControllableState(
        isChecked,
        defaultChecked,
        onChange
    );

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!loading) {
            setIsOn(event.target.checked);
        }
    };

    return (
        <StyledSwitch {...slot('root')} {...rest}>
            <StyledSwitchRow {...slot('row')} $labelPosition={labelPosition}>
                <StyledSwitchControl {...slot('control')} $size={size}>
                    <StyledSwitchInput
                        {...slot('input')}
                        ref={ref}
                        id={inputId}
                        type="checkbox"
                        role="switch"
                        name={name}
                        value={value}
                        checked={isOn}
                        disabled={isDisabled}
                        onChange={handleChange}
                        aria-label={ariaLabel}
                        aria-describedby={helpMessage ? messageId : undefined}
                        aria-disabled={loading || undefined}
                        aria-busy={loading || undefined}
                    />
                    <StyledSwitchTrack {...slot('track')} aria-hidden="true">
                        <StyledSwitchKnob {...slot('knob')}>
                            {loading ? (
                                <Spinner
                                    size="small"
                                    label={null}
                                    style={{ width: '100%', height: '100%' }}
                                />
                            ) : (
                                (checkedIcon || uncheckedIcon) && (
                                    <IconSwap
                                        icon={
                                            isOn ? checkedIcon : uncheckedIcon
                                        }
                                        swapKey={isOn ? 'on' : 'off'}
                                        size={size === 'large' ? '14' : '12'}
                                    />
                                )
                            )}
                        </StyledSwitchKnob>
                    </StyledSwitchTrack>
                </StyledSwitchControl>
                {label && (
                    <StyledSwitchLabel
                        {...slot('label')}
                        htmlFor={inputId}
                        $isDisabled={isDisabled}
                    >
                        {label}
                    </StyledSwitchLabel>
                )}
            </StyledSwitchRow>
            {helpMessage && (
                <div id={messageId}>
                    <HelpMessage>{helpMessage}</HelpMessage>
                </div>
            )}
        </StyledSwitch>
    );
});

Switch.displayName = 'NSSwitch';

export default configureSwitch(Switch);
