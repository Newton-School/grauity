import React, { forwardRef } from 'react';

import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { Label } from '../Label';
import { useFieldMessages } from '../useFieldMessages';
import {
    StyledComboboxTagsContainer,
    StyledComboboxTextInput,
    StyledComboboxTrigger,
    StyledComboboxTriggerContainer,
} from './Combobox.styles';
import { ComboboxTags } from './ComboboxTags';
import { ComboboxTriggerInternalProps } from './types';

const ComboboxTrigger = forwardRef<
    HTMLDivElement,
    ComboboxTriggerInternalProps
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
        onTriggerClick = () => {},
        selectedItems = [],
        onItemDismissClick = () => {},
        inputText = '',
        onTextInputChange = () => {},
        onKeyDown = () => {},
        inputRef = null,
        inputProps = {},
        isOpen,
        listboxId,
        multiple,
        tagProps = {},
        renderValue = null,
    } = props;

    const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
        useFieldMessages({
            hasHelpMessage: !!helpMessage,
            hasErrorMessage: !!errorMessage,
            describedBy: inputProps['aria-describedby'],
        });

    const hasSelectedItems = Array.isArray(selectedItems)
        ? selectedItems.length > 0
        : !!selectedItems;

    return (
        <StyledComboboxTriggerContainer>
            {label && (
                <Label
                    name={name}
                    isRequired={isRequired}
                    isDisabled={isDisabled}
                    color={color === 'brand' ? 'primary' : color}
                >
                    {label}
                </Label>
            )}
            <StyledComboboxTrigger
                ref={ref as React.Ref<HTMLDivElement>}
                onClick={() => {
                    if (!isDisabled) {
                        onTriggerClick();
                        inputRef?.current?.focus();
                    }
                }}
                $color={color}
                $isDisabled={isDisabled}
                $isFocused={isOpen}
                role="combobox"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-controls={listboxId}
            >
                <StyledComboboxTagsContainer>
                    <ComboboxTags
                        selectedItems={selectedItems}
                        onItemDismissClick={onItemDismissClick}
                        isDisabled={isDisabled}
                        tagProps={tagProps}
                        renderValue={renderValue}
                    />
                    <StyledComboboxTextInput
                        aria-invalid={ariaInvalid}
                        aria-required={isRequired || undefined}
                        {...inputProps}
                        aria-describedby={ariaDescribedBy}
                        id={name}
                        value={inputText}
                        ref={inputRef}
                        placeholder={
                            hasSelectedItems && !multiple ? '' : placeholder
                        }
                        disabled={isDisabled}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        onChange={(e) => {
                            onTextInputChange(e.target.value);
                        }}
                        onKeyDown={onKeyDown}
                        role="textbox"
                    />
                </StyledComboboxTagsContainer>
            </StyledComboboxTrigger>
            {helpMessage && (
                <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
            )}
            {errorMessage && (
                <ErrorMessage id={errorMessageId}>{errorMessage}</ErrorMessage>
            )}
        </StyledComboboxTriggerContainer>
    );
});

export default ComboboxTrigger;
