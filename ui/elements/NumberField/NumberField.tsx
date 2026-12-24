import React, { forwardRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
import { withDefaultProps } from '../../config';
import { IconButton } from '../Button';
import TextField from '../Form/TextField';
import { StyledStepButtons } from './NumberField.styles';
import { NumberFieldProps } from './types';
import {
    addNumbers,
    clampNumber,
    cleanNumberText,
    formatNumber,
    isNumberDraft,
    parseNumber,
} from './utils';

const STEP_BUTTON_PROPS = {
    size: 'extra-small',
    iconSize: '20',
    variant: 'tertiary',
    color: 'neutral',
    tabIndex: -1,
    style: { width: 24, height: 24 },
} as const;

const getInputMode = (min: number | undefined, step: number) => {
    if (!(min >= 0)) {
        return 'text';
    }
    return Number.isInteger(step) ? 'numeric' : 'decimal';
};

const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(
    (props, ref) => {
        const {
            id,
            name,
            value: valueProp,
            defaultValue = null,
            onChange,
            min,
            max,
            step = 1,
            formatValue,
            showStepButtons = true,
            decreaseIcon = 'remove',
            increaseIcon = 'plus',
            decreaseLabel = 'Decrease',
            increaseLabel = 'Increase',
            isDisabled = false,
            isReadOnly = false,
            autoComplete = 'off',
            adornments,
            onKeyDown,
            onFocus,
            onBlur,
            ...rest
        } = props;
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );
        const [draft, setDraft] = useState<string | null>(null);
        const [isFocused, setIsFocused] = useState(false);
        const parsedDraft =
            draft === null ? null : parseNumber(cleanNumberText(draft));
        const isDraftCurrent =
            draft !== null &&
            (parsedDraft === undefined || parsedDraft === value);
        const isEditable = !isDisabled && !isReadOnly;
        const canFormat =
            !!formatValue && !isFocused && formatNumber(value) !== '';
        const numberText = formatNumber(value);
        const valueText = canFormat ? formatValue(value) : numberText;
        const hasOwnText =
            !!formatValue || (isDraftCurrent && draft !== numberText);

        const commit = (nextValue: number | null) => {
            setDraft(null);
            if (nextValue !== value) {
                setValue(nextValue);
            }
        };

        const stepBy = (amount: number) =>
            commit(clampNumber(addNumbers(value ?? 0, amount), min, max));

        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const text = cleanNumberText(event.target.value);
            if (!isNumberDraft(text, !(min >= 0))) {
                return;
            }
            const nextValue = parseNumber(text);
            setDraft(event.target.value);
            if (nextValue !== undefined && nextValue !== value) {
                setValue(nextValue);
            }
        };

        const commitDraft = () => {
            if (draft !== null) {
                commit(value === null ? null : clampNumber(value, min, max));
            }
        };

        const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
            setIsFocused(false);
            commitDraft();
            onBlur?.(event);
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLInputElement>
        ) => {
            onKeyDown?.(event);
            if (event.key === 'Enter' && !event.defaultPrevented) {
                commitDraft();
            }
            const isStepKey =
                event.key === 'ArrowUp' || event.key === 'ArrowDown';
            if (isStepKey && isEditable && !event.defaultPrevented) {
                event.preventDefault();
                stepBy(event.key === 'ArrowUp' ? step : -step);
            }
        };

        return (
            <>
                <TextField
                    role="spinbutton"
                    aria-valuenow={value ?? undefined}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    {...rest}
                    ref={ref}
                    id={id ?? name}
                    name={hasOwnText ? undefined : name}
                    type="text"
                    inputMode={getInputMode(min, step)}
                    autoComplete={autoComplete}
                    value={isDraftCurrent ? draft : valueText}
                    isDisabled={isDisabled}
                    isReadOnly={isReadOnly}
                    onChange={handleChange}
                    onFocus={(event) => {
                        setIsFocused(true);
                        onFocus?.(event);
                    }}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    adornments={{
                        start: adornments?.start,
                        end: showStepButtons && (
                            <StyledStepButtons
                                onMouseDown={(event) => event.preventDefault()}
                            >
                                <IconButton
                                    {...STEP_BUTTON_PROPS}
                                    icon={decreaseIcon}
                                    ariaLabel={decreaseLabel}
                                    disabled={
                                        !isEditable ||
                                        (value !== null && value <= min)
                                    }
                                    onClick={() => stepBy(-step)}
                                />
                                <IconButton
                                    {...STEP_BUTTON_PROPS}
                                    icon={increaseIcon}
                                    ariaLabel={increaseLabel}
                                    disabled={
                                        !isEditable ||
                                        (value !== null && value >= max)
                                    }
                                    onClick={() => stepBy(step)}
                                />
                            </StyledStepButtons>
                        ),
                    }}
                />
                {hasOwnText && name && (
                    <input
                        type="hidden"
                        name={name}
                        value={numberText}
                        disabled={isDisabled}
                    />
                )}
            </>
        );
    }
);

NumberField.displayName = 'NSNumberField';

export default withDefaultProps('NumberField', NumberField);
