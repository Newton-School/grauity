import React, { forwardRef, useId } from 'react';

import { BaseItemOptionProps } from '../../DropdownMenu';
import { Icon } from '../../Icon';
import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { Label } from '../Label';
import { useFieldMessages } from '../useFieldMessages';
import {
    StyledCustomTrigger,
    StyledDropdown,
    StyledDropdownTrigger,
} from './Dropdown.styles';
import { DropdownTriggerInternalProps, DropdownTriggerSize } from './types';

const TRIGGER_SIZES: DropdownTriggerSize[] = [
    'small',
    'medium',
    'large',
    'extra-large',
];

const DropdownTrigger = forwardRef<
    HTMLButtonElement | HTMLDivElement,
    DropdownTriggerInternalProps
>((props, ref) => {
    const {
        name,
        label,
        placeholder = 'Select',
        isRequired = false,
        isDisabled = false,
        helpMessage,
        errorMessage,
        color = 'brand',
        showSelectedValueOnTrigger = true,
        onTriggerClick = () => {},
        selectedValues = [],
        multiple = false,
        trigger,
        ariaLabel,
        size = 'medium',
        triggerClassName,
        isOpen,
        listboxId,
    } = props;

    const id = useId();
    const labelId = `dropdown-label-${id}`;
    const valueId = `dropdown-value-${id}`;
    const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
        useFieldMessages({
            hasHelpMessage: !!helpMessage,
            hasErrorMessage: !!errorMessage,
            describedBy: ariaLabel ? valueId : undefined,
        });

    const getCurrentValue = (): string => {
        if (!showSelectedValueOnTrigger) {
            return placeholder;
        }
        if (multiple && Array.isArray(selectedValues)) {
            return selectedValues?.length
                ? `${selectedValues.length} selected`
                : placeholder;
        }
        if (!multiple) {
            return (
                (selectedValues as BaseItemOptionProps)?.label ||
                (selectedValues as BaseItemOptionProps[])?.[0]?.label ||
                placeholder
            );
        }
        return placeholder;
    };

    if (trigger) {
        return (
            <StyledCustomTrigger
                ref={ref as React.Ref<HTMLDivElement>}
                className={triggerClassName}
                onClick={() => {
                    if (!isDisabled) {
                        onTriggerClick();
                    }
                }}
            >
                {trigger}
            </StyledCustomTrigger>
        );
    }

    return (
        <StyledDropdown className={triggerClassName}>
            {label && (
                <Label
                    id={labelId}
                    name={name}
                    isRequired={isRequired}
                    isDisabled={isDisabled}
                    color={color === 'brand' ? 'primary' : color}
                >
                    {label}
                </Label>
            )}
            <StyledDropdownTrigger
                ref={ref as React.Ref<HTMLButtonElement>}
                id={name}
                name={name}
                variant="secondary"
                color={color === 'brand' ? 'neutral' : color}
                size={TRIGGER_SIZES.includes(size) ? size : 'medium'}
                fullWidth
                onClick={() => onTriggerClick()}
                showAnimationOnClick={false}
                disabled={isDisabled}
                ariaLabel={ariaLabel}
                aria-labelledby={
                    label && !ariaLabel ? `${labelId} ${valueId}` : undefined
                }
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listboxId : undefined}
                aria-describedby={ariaDescribedBy}
                aria-invalid={ariaInvalid}
            >
                <span id={valueId}>{getCurrentValue()}</span>
                <Icon name="chevron-down" color="currentColor" />
            </StyledDropdownTrigger>
            {helpMessage && (
                <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
            )}
            {errorMessage && (
                <ErrorMessage id={errorMessageId}>{errorMessage}</ErrorMessage>
            )}
        </StyledDropdown>
    );
});

export default DropdownTrigger;
