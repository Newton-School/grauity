import React, { useId } from 'react';

import { withDefaultProps } from '../../../config';
import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { useFieldMessages } from '../useFieldMessages';
import {
    StyledRadioButton,
    StyledRadioButtonInput,
    StyledRadioButtonLabel,
    StyledRadioButtonWithMessage,
} from './RadioButton.styles';
import { RadioButtonProps } from './types';

/**
 * A radio button is a form element that allows the user to select one option from a set of choices.
 * Radio buttons are typically used in groups, where only one option can be selected at a time.
 */
const RadioButton = (props: RadioButtonProps) => {
    const {
        name,
        value,
        label,
        isRequired = false,
        size = 'medium',
        state = 'default',
        helpMessage,
        errorMessage,
        onChange = () => {},
        checked = false,
        isDisabled = false,
        className,
        color = 'brand',
    } = props;

    const id = useId();
    const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
        useFieldMessages({
            hasHelpMessage: !!helpMessage,
            hasErrorMessage: !!errorMessage,
        });

    return (
        <StyledRadioButtonWithMessage>
            <StyledRadioButton className={className}>
                <StyledRadioButtonInput
                    aria-label={label}
                    aria-checked={checked}
                    aria-describedby={ariaDescribedBy}
                    aria-invalid={ariaInvalid}
                    aria-required={isRequired || undefined}
                    id={`radio-button-${id}`}
                    $size={size}
                    $state={state}
                    type="radio"
                    name={name}
                    value={value}
                    onChange={(e) => {
                        onChange(e);
                    }}
                    disabled={isDisabled}
                    checked={checked}
                    $color={color}
                />
                {label && (
                    <StyledRadioButtonLabel
                        htmlFor={`radio-button-${id}`}
                        $isRequired={isRequired}
                        $isDisabled={isDisabled}
                        $size={size}
                        $color={color === 'brand' ? 'primary' : color}
                    >
                        {label}
                    </StyledRadioButtonLabel>
                )}
            </StyledRadioButton>
            {helpMessage && (
                <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
            )}
            {errorMessage && (
                <ErrorMessage id={errorMessageId}>{errorMessage}</ErrorMessage>
            )}
        </StyledRadioButtonWithMessage>
    );
};

export default withDefaultProps('RadioButton', RadioButton);
