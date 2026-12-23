import React, { forwardRef, useId, useRef } from 'react';

import { useControllableState } from '../../../hooks';
import { Icon } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledAnswerOptionGroup,
    StyledExplanation,
    StyledExplanationTitle,
    StyledFocusRing,
    StyledGroupLabel,
    StyledLetter,
    StyledMark,
    StyledOption,
    StyledOptionContent,
    StyledOptionInput,
    StyledOptionLabel,
    StyledRadioDot,
    StyledResult,
} from './AnswerOptionGroup.styles';
import { RESULT_ICON_COLORS, RESULT_ICONS } from './constants';
import { AnswerOptionGroupProps } from './types';
import {
    getOptionLetter,
    getOptionState,
    getResultText,
    getSummary,
    getTargetIndex,
    isArrowKey,
    isResult,
} from './utils';

const CHECK_COLOR = 'var(--text-emphasis-white-default, #ffffff)';

const AnswerOptionGroup = forwardRef<HTMLDivElement, AnswerOptionGroupProps>(
    (props, ref) => {
        const {
            options,
            isMultiple = false,
            value: valueProp,
            defaultValue = [],
            onChange,
            name,
            label,
            ariaLabel,
            isSubmitted = false,
            correctValues,
            explanation,
            isLocked = false,
            isDisabled = false,
            onKeyDown,
            ...rest
        } = props;

        const id = useId();
        const inputs = useRef<(HTMLInputElement | null)[]>([]);
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );

        const isReadOnly = isLocked || isSubmitted;
        const hasResults = isSubmitted && Boolean(correctValues);

        const select = (index: number) => {
            const { value: optionValue } = options[index];
            const isSelected = value.includes(optionValue);
            if (isReadOnly || (!isMultiple && isSelected)) {
                return;
            }
            if (!isMultiple) {
                setValue([optionValue]);
                return;
            }
            setValue(
                options
                    .map((option) => option.value)
                    .filter((item) =>
                        item === optionValue
                            ? !isSelected
                            : value.includes(item)
                    )
            );
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
            onKeyDown?.(event);
            const currentIndex = inputs.current.indexOf(
                event.target as HTMLInputElement
            );
            if (
                event.defaultPrevented ||
                event.ctrlKey ||
                event.metaKey ||
                event.altKey ||
                currentIndex === -1
            ) {
                return;
            }
            const enabledIndexes = options
                .map((_, index) => index)
                .filter((index) => !options[index].isDisabled);
            const targetIndex = getTargetIndex(
                event.key,
                currentIndex,
                enabledIndexes
            );
            if (targetIndex === -1) {
                return;
            }
            event.preventDefault();
            inputs.current[targetIndex]?.focus();
            if (!isMultiple || !isArrowKey(event.key)) {
                select(targetIndex);
            }
        };

        return (
            <StyledAnswerOptionGroup
                {...rest}
                ref={ref}
                role={isMultiple ? 'group' : 'radiogroup'}
                aria-label={ariaLabel}
                aria-labelledby={
                    label && !ariaLabel ? `${id}-label` : undefined
                }
                aria-disabled={isDisabled || undefined}
                onKeyDown={handleKeyDown}
            >
                {label && (
                    <StyledGroupLabel id={`${id}-label`}>
                        {label}
                    </StyledGroupLabel>
                )}
                {options.map((option, index) => {
                    const isSelected = value.includes(option.value);
                    const isOptionDisabled = isDisabled || option.isDisabled;
                    const isInteractive = !isOptionDisabled && !isReadOnly;
                    const state = getOptionState(
                        isSelected,
                        Boolean(correctValues?.includes(option.value)),
                        hasResults
                    );
                    const resultId = `${id}-result-${index}`;
                    return (
                        <StyledOption
                            key={option.value}
                            data-state={state}
                            $state={state}
                            $isInteractive={isInteractive}
                            $isDisabled={isOptionDisabled}
                        >
                            <StyledOptionLabel $isInteractive={isInteractive}>
                                <StyledOptionInput
                                    ref={(node) => {
                                        inputs.current[index] = node;
                                    }}
                                    type={isMultiple ? 'checkbox' : 'radio'}
                                    name={name ?? id}
                                    value={option.value}
                                    checked={isSelected}
                                    disabled={isOptionDisabled}
                                    aria-disabled={isReadOnly || undefined}
                                    aria-describedby={
                                        isResult(state) ? resultId : undefined
                                    }
                                    onChange={() => select(index)}
                                />
                                <StyledFocusRing />
                                <StyledLetter
                                    $state={state}
                                    $isMultiple={isMultiple}
                                >
                                    {getOptionLetter(index)}
                                </StyledLetter>
                                <StyledOptionContent>
                                    {option.content}
                                </StyledOptionContent>
                                {!hasResults && (
                                    <StyledMark
                                        $isMultiple={isMultiple}
                                        $isSelected={isSelected}
                                    >
                                        {isSelected && !isMultiple && (
                                            <StyledRadioDot />
                                        )}
                                        {isSelected && isMultiple && (
                                            <Icon
                                                name="check"
                                                size="16"
                                                color={CHECK_COLOR}
                                            />
                                        )}
                                    </StyledMark>
                                )}
                            </StyledOptionLabel>
                            {isResult(state) && (
                                <StyledResult id={resultId}>
                                    <Icon
                                        name={RESULT_ICONS[state]}
                                        size="20"
                                        color={RESULT_ICON_COLORS[state]}
                                    />
                                    {getResultText(state, isMultiple)}
                                </StyledResult>
                            )}
                        </StyledOption>
                    );
                })}
                <VisuallyHidden role="status">
                    {hasResults ? getSummary(value, correctValues) : ''}
                </VisuallyHidden>
                {isSubmitted && explanation && (
                    <StyledExplanation>
                        <StyledExplanationTitle>
                            Explanation
                        </StyledExplanationTitle>
                        {explanation}
                    </StyledExplanation>
                )}
            </StyledAnswerOptionGroup>
        );
    }
);

AnswerOptionGroup.displayName = 'AnswerOptionGroup';

export default AnswerOptionGroup;
