import React, { forwardRef, useId } from 'react';

import Checkbox from '../Checkbox/Checkbox';
import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { Label } from '../Label';
import { useFieldMessages } from '../useFieldMessages';
import { StyledCheckboxGroup } from './CheckboxGroup.styles';
import { CheckboxGroupProps } from './types';

const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(
    (props, ref) => {
        const {
            name,
            label,
            items = [],
            value = [],
            onChange = () => {},
            isRequired = false,
            helpMessage,
            errorMessage,
            color = 'brand',
            className,
        } = props;

        const labelId = useId();
        const { helpMessageId, errorMessageId, ariaDescribedBy } =
            useFieldMessages({
                hasHelpMessage: !!helpMessage,
                hasErrorMessage: !!errorMessage,
            });

        return (
            <StyledCheckboxGroup
                ref={ref}
                className={className}
                role="group"
                aria-labelledby={label ? labelId : undefined}
                aria-describedby={ariaDescribedBy}
            >
                {label && (
                    <Label
                        id={labelId}
                        name={name}
                        isRequired={isRequired}
                        color={color === 'brand' ? 'primary' : color}
                    >
                        {label}
                    </Label>
                )}
                {items.map((item) => (
                    <Checkbox
                        key={`${name}-${item.value}`}
                        name={name}
                        isRequired={isRequired && !label && items.length === 1}
                        {...item}
                        isChecked={value.includes(item.value)}
                        color={color}
                        onChange={(e) => {
                            if (e.target.checked) {
                                onChange([...value, item.value]);
                            } else {
                                onChange(value.filter((v) => v !== item.value));
                            }
                        }}
                    />
                ))}
                {helpMessage && (
                    <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
                )}
                {errorMessage && (
                    <ErrorMessage id={errorMessageId}>
                        {errorMessage}
                    </ErrorMessage>
                )}
            </StyledCheckboxGroup>
        );
    }
);

export default CheckboxGroup;
