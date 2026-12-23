import React, { forwardRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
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
            value: valueProp,
            defaultValue = null,
            onChange,
            min,
            max,
            step = 1,
            isDisabled = false,
            isReadOnly = false,
            autoComplete = 'off',
            adornments,
            onKeyDown,
            onBlur,
            ...rest
        } = props;
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );
        const [draft, setDraft] = useState<string | null>(null);
        const parsedDraft = draft === null ? null : parseNumber(draft);
        const isDraftCurrent =
            draft !== null &&
            (parsedDraft === undefined || parsedDraft === value);
        const isEditable = !isDisabled && !isReadOnly;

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
            setDraft(text);
            if (nextValue !== undefined && nextValue !== value) {
                setValue(nextValue);
            }
        };

        const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
            if (draft !== null) {
                commit(value === null ? null : clampNumber(value, min, max));
            }
            onBlur?.(event);
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLInputElement>
        ) => {
            onKeyDown?.(event);
            const isStepKey =
                event.key === 'ArrowUp' || event.key === 'ArrowDown';
            if (isStepKey && isEditable && !event.defaultPrevented) {
                event.preventDefault();
                stepBy(event.key === 'ArrowUp' ? step : -step);
            }
        };

        return (
            <TextField
                role="spinbutton"
                aria-valuenow={value ?? undefined}
                aria-valuemin={min}
                aria-valuemax={max}
                {...rest}
                ref={ref}
                type="text"
                inputMode={getInputMode(min, step)}
                autoComplete={autoComplete}
                value={isDraftCurrent ? draft : formatNumber(value)}
                isDisabled={isDisabled}
                isReadOnly={isReadOnly}
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                adornments={{
                    start: adornments?.start,
                    end: (
                        <StyledStepButtons
                            onMouseDown={(event) => event.preventDefault()}
                        >
                            <IconButton
                                {...STEP_BUTTON_PROPS}
                                icon="remove"
                                ariaLabel="Decrease"
                                disabled={
                                    !isEditable ||
                                    (value !== null && value <= min)
                                }
                                onClick={() => stepBy(-step)}
                            />
                            <IconButton
                                {...STEP_BUTTON_PROPS}
                                icon="plus"
                                ariaLabel="Increase"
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
        );
    }
);

NumberField.displayName = 'NumberField';

export default NumberField;
