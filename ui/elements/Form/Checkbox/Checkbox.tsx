import React, { useId } from 'react';

import { withDefaultProps } from '../../../config';
import { Icon } from '../../Icon';
import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { useFieldMessages } from '../useFieldMessages';
import {
    StyledCheckbox,
    StyledCheckboxButton,
    StyledCheckboxLabel,
    StyledCheckboxWithMessage,
} from './Checkbox.styles';
import { CheckboxProps } from './types';
import { getIconSize } from './utils';

/**
 * A checkbox is a form element that allows the user to select one or more options from a set of choices.
 * Checkboxes are typically used in groups, where one or multiple options can be selected at a time.
 */
const Checkbox: React.FC<CheckboxProps> = ({
    name,
    label,
    isRequired = false,
    size = 'medium',
    state = 'default',
    helpMessage,
    errorMessage,
    onChange = () => {},
    isChecked = false,
    isIndeterminate = false,
    isDisabled = false,
    value,
    className,
    color = 'brand',
}) => {
    const id = useId();
    const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
        useFieldMessages({
            hasHelpMessage: !!helpMessage,
            hasErrorMessage: !!errorMessage,
        });

    const handleCheckboxButtonClick = (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        if (isDisabled) {
            return;
        }

        if (isChecked && isIndeterminate) {
            onChange({
                ...e,
                target: {
                    ...e.target,
                    name,
                    value,
                    checked: false,
                },
            } as any);
            return;
        }

        onChange({
            ...e,
            target: {
                ...e.target,
                name,
                value,
                checked: !isChecked,
            },
        } as any);
    };

    return (
        <StyledCheckboxWithMessage>
            <StyledCheckbox className={className}>
                <StyledCheckboxButton
                    type="button"
                    role="checkbox"
                    name={name}
                    aria-checked={isIndeterminate ? 'mixed' : isChecked}
                    data-state={isChecked ? 'checked' : 'unchecked'}
                    $size={size}
                    $state={state}
                    $checked={isChecked}
                    onClick={handleCheckboxButtonClick}
                    disabled={isDisabled}
                    id={`checkbox-${id}`}
                    $indeterminate={isIndeterminate}
                    aria-labelledby={label ? `checkbox-label-${id}` : undefined}
                    aria-describedby={ariaDescribedBy}
                    aria-invalid={ariaInvalid}
                    aria-required={isRequired || undefined}
                    $color={color}
                >
                    {isChecked && !isIndeterminate && (
                        <Icon
                            size={getIconSize(size)}
                            name="check"
                            color="var(--text-emphasis-white-default, #ffffff)"
                        />
                    )}
                    {isIndeterminate && (
                        <Icon
                            size={getIconSize(size)}
                            name="remove"
                            color="var(--text-emphasis-white-default, #ffffff)"
                        />
                    )}
                </StyledCheckboxButton>
                {label && (
                    <StyledCheckboxLabel
                        htmlFor={`checkbox-${id}`}
                        $isRequired={isRequired}
                        $isDisabled={isDisabled}
                        id={`checkbox-label-${id}`}
                    >
                        {label}
                    </StyledCheckboxLabel>
                )}
            </StyledCheckbox>
            {helpMessage && (
                <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
            )}
            {errorMessage && (
                <ErrorMessage id={errorMessageId}>{errorMessage}</ErrorMessage>
            )}
        </StyledCheckboxWithMessage>
    );
};

export default withDefaultProps('Checkbox', Checkbox);
