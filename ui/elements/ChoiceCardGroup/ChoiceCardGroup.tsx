import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { ErrorMessage } from '../Form/ErrorMessage';
import { HelpMessage } from '../Form/HelpMessage';
import { StyledLabel } from '../Form/index.styles';
import { useFieldMessages } from '../Form/useFieldMessages';
import ChoiceCard from './ChoiceCard';
import {
    StyledChoiceCardGrid,
    StyledChoiceCardGroup,
} from './ChoiceCardGroup.styles';
import { ChoiceCardGroupProps } from './types';

const ChoiceCardGroup = forwardRef<HTMLDivElement, ChoiceCardGroupProps>(
    (props, ref) => {
        const {
            options = [],
            multiple = false,
            value,
            defaultValue,
            onChange,
            name,
            label,
            ariaLabel,
            columns = 2,
            isRequired = false,
            isDisabled = false,
            helpMessage,
            errorMessage,
            'aria-describedby': describedByProp,
            ...rest
        } = props;
        const id = useId();
        const labelId = `${id}-label`;
        const { helpMessageId, errorMessageId, ariaDescribedBy } =
            useFieldMessages({
                hasHelpMessage: !!helpMessage,
                hasErrorMessage: !!errorMessage,
                describedBy: describedByProp,
            });
        const [selected, setSelected] = useControllableState<string | string[]>(
            value,
            defaultValue ?? (multiple ? [] : ''),
            onChange as (value: string | string[]) => void
        );
        const selectedValues = ([] as string[]).concat(selected ?? []);

        const handleSelect = (optionValue: string) => {
            if (!multiple) {
                setSelected(optionValue);
            } else if (selectedValues.includes(optionValue)) {
                setSelected(
                    selectedValues.filter((item) => item !== optionValue)
                );
            } else {
                setSelected([...selectedValues, optionValue]);
            }
        };

        return (
            <StyledChoiceCardGroup
                role={multiple ? 'group' : 'radiogroup'}
                aria-label={ariaLabel}
                aria-labelledby={label && !ariaLabel ? labelId : undefined}
                aria-required={(!multiple && isRequired) || undefined}
                {...rest}
                ref={ref}
                aria-describedby={ariaDescribedBy}
            >
                {label && (
                    <StyledLabel
                        as="span"
                        id={labelId}
                        $isRequired={isRequired}
                        $color="primary"
                    >
                        {label}
                    </StyledLabel>
                )}
                <StyledChoiceCardGrid $columns={columns}>
                    {options.map((option) => (
                        <ChoiceCard
                            key={option.value}
                            option={option}
                            name={name ?? id}
                            isMultiple={multiple}
                            isSelected={selectedValues.includes(option.value)}
                            isDisabled={isDisabled || !!option.isDisabled}
                            isInvalid={!!errorMessage}
                            onSelect={() => handleSelect(option.value)}
                        />
                    ))}
                </StyledChoiceCardGrid>
                <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
                <ErrorMessage id={errorMessageId}>{errorMessage}</ErrorMessage>
            </StyledChoiceCardGroup>
        );
    }
);

ChoiceCardGroup.displayName = 'ChoiceCardGroup';

export default ChoiceCardGroup;
