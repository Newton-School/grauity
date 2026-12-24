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
import { configureChoiceCardGroup, useChoiceCardGroupSlot } from './config';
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
            layout = 'horizontal',
            marker = 'control',
            renderOption,
            iconPosition = 'left',
            iconAlign,
            isRequired = false,
            isDisabled = false,
            isReadOnly = false,
            helpMessage,
            errorMessage,
            'aria-describedby': describedByProp,
            ...rest
        } = props;
        const slot = useChoiceCardGroupSlot();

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
            if (isReadOnly) {
                return;
            }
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
                {...slot('root')}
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
                        {...slot('label')}
                        as="span"
                        id={labelId}
                        $isRequired={isRequired}
                        $color="primary"
                    >
                        {label}
                    </StyledLabel>
                )}
                <StyledChoiceCardGrid {...slot('grid')} $columns={columns}>
                    {options.map((option, index) => (
                        <ChoiceCard
                            key={option.value}
                            option={option}
                            index={index}
                            layout={
                                iconPosition === 'top' ? 'vertical' : layout
                            }
                            marker={marker}
                            renderOption={renderOption}
                            iconPosition={iconPosition}
                            iconAlign={iconAlign}
                            isReadOnly={isReadOnly}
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

ChoiceCardGroup.displayName = 'NSChoiceCardGroup';

export default configureChoiceCardGroup(ChoiceCardGroup);
