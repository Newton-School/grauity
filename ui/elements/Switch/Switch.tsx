import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { HelpMessage } from '../Form/HelpMessage';
import Spinner from '../Spinner';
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
        isLoading = false,
        onChange,
        ariaLabel,
        ...rest
    } = props;

    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const [isOn, setIsOn] = useControllableState(
        isChecked,
        defaultChecked,
        onChange
    );

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!isLoading) {
            setIsOn(event.target.checked);
        }
    };

    return (
        <StyledSwitch {...rest}>
            <StyledSwitchRow $labelPosition={labelPosition}>
                <StyledSwitchControl $size={size}>
                    <StyledSwitchInput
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
                        aria-disabled={isLoading || undefined}
                        aria-busy={isLoading || undefined}
                    />
                    <StyledSwitchTrack aria-hidden="true">
                        <StyledSwitchKnob>
                            {isLoading && (
                                <Spinner
                                    size="small"
                                    label={null}
                                    style={{ width: '100%', height: '100%' }}
                                />
                            )}
                        </StyledSwitchKnob>
                    </StyledSwitchTrack>
                </StyledSwitchControl>
                {label && (
                    <StyledSwitchLabel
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

Switch.displayName = 'Switch';

export default Switch;
