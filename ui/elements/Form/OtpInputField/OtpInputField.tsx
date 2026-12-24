import React, { useEffect, useId, useRef, useState } from 'react';

import { ErrorMessage } from '../ErrorMessage';
import { Label } from '../Label/index';
import { SuccessMessage } from '../SuccessMessage';
import { useFieldMessages } from '../useFieldMessages';
import {
    StyledOtpContainer,
    StyledOtpInput,
    StyledOtpInputField,
} from './OtpInputField.styles';
import { OtpInputFieldProps } from './types';
import { fillOtpValue, getAllowedCharacters, getSplitOtpValue } from './utils';

const OtpInputField = (props: OtpInputFieldProps) => {
    const {
        value = '',
        label,
        name,
        length = 4,
        type = 'numeric',
        fullWidth = false,
        onChange = () => {},
        onBlur = () => {},
        style,
        isOtpCorrect = false,
        isOtpWrong = false,
        isDisabled = false,
        errorMessage = 'Wrong OTP. Please try again',
        successMessage = 'OTP is correct',
        color = 'brand',
        className,
    } = props;

    const id = useId();
    const labelId = `otp-label-${id}`;
    const successMessageId = `success-message-${id}`;
    const { errorMessageId, ariaDescribedBy } = useFieldMessages({
        hasHelpMessage: false,
        hasErrorMessage: isOtpWrong && !!errorMessage,
        describedBy:
            isOtpCorrect && successMessage ? successMessageId : undefined,
    });

    const inputRefs = useRef<Array<HTMLInputElement | null>>(
        Array(length).fill(null)
    );
    const [otpValue, setOtpValue] = useState(getSplitOtpValue(value, length));

    const handleChange = (newOtpValue: string[]) => {
        setOtpValue(newOtpValue);
        onChange({
            target: {
                name,
                value: newOtpValue.join(''),
            },
        });
    };

    const fillFrom = (startIndex: number, characters: string[]) => {
        handleChange(fillOtpValue(otpValue, characters, startIndex, length));
        inputRefs.current[
            Math.min(startIndex + characters.length, length - 1)
        ]?.focus();
    };

    const handleIndividualInputChange = (
        event: React.FormEvent<HTMLInputElement>,
        index: number
    ) => {
        const newValue = (event.target as HTMLInputElement).value;
        const characters = getAllowedCharacters(newValue, type);
        if (newValue.length > 1) {
            if (characters.length >= length) {
                fillFrom(0, characters);
            }
            return;
        }
        if (characters.length !== newValue.length) {
            return;
        }
        const updatedOtpValue = [...otpValue];
        updatedOtpValue[index] = newValue;
        handleChange(updatedOtpValue);

        if (index < length - 1 && newValue !== '') {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        switch (event.key) {
            case 'ArrowUp':
            case 'ArrowDown':
                event.preventDefault();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                if (index > 0) {
                    inputRefs.current[index - 1]?.focus();
                }
                break;
            case 'ArrowRight':
                event.preventDefault();
                if (index < length - 1) {
                    inputRefs.current[index + 1]?.focus();
                }
                break;
            case 'Backspace':
                if (!otpValue[index] && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                }
                break;
            default:
                break;
        }
    };

    const handlePaste = (
        event: React.ClipboardEvent<HTMLInputElement>,
        index: number
    ) => {
        event.preventDefault();
        const characters = getAllowedCharacters(
            event.clipboardData.getData('text'),
            type
        );
        if (characters.length > 0) {
            fillFrom(characters.length >= length ? 0 : index, characters);
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
        if (
            e.relatedTarget &&
            e.currentTarget.contains(e.relatedTarget as Node)
        ) {
            return;
        }
        onBlur({
            target: {
                name,
                value: otpValue.join(''),
            },
        });
    };

    useEffect(() => {
        if (value === otpValue.join('')) {
            return;
        }
        setOtpValue(getSplitOtpValue(value, length));
    }, [value, length]);

    return (
        <StyledOtpInputField className={className}>
            {label && (
                <Label
                    id={labelId}
                    name={name}
                    isRequired
                    color={color === 'brand' ? 'primary' : color}
                >
                    {label}
                </Label>
            )}
            <StyledOtpContainer
                role="group"
                aria-labelledby={label ? labelId : undefined}
                onBlur={handleBlur}
            >
                {Array.from({ length }).map((_, index) => {
                    return (
                        <StyledOtpInput
                            key={`otp-input-field-${name}-${index + 1}`}
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            as="input"
                            id={index === 0 ? name : undefined}
                            aria-label={`${
                                type === 'numeric' ? 'Digit' : 'Character'
                            } ${index + 1} of ${length}`}
                            aria-describedby={ariaDescribedBy}
                            aria-invalid={isOtpWrong || undefined}
                            aria-required
                            autoComplete={index === 0 ? 'one-time-code' : 'off'}
                            style={style}
                            placeholder="-"
                            value={otpValue[index] || ''}
                            onInput={(e) =>
                                handleIndividualInputChange(e, index)
                            }
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            maxLength={index === 0 ? length : 1}
                            onPaste={(e) => handlePaste(e, index)}
                            onFocus={(e) => e.target.select()}
                            $isOtpCorrect={isOtpCorrect}
                            $isOtpWrong={isOtpWrong}
                            disabled={isDisabled}
                            $color={color}
                            $fullWidth={fullWidth}
                            inputMode={type === 'numeric' ? 'numeric' : 'text'}
                        />
                    );
                })}
            </StyledOtpContainer>
            {isOtpWrong && (
                <ErrorMessage id={errorMessageId} iconSize="16">
                    {errorMessage}
                </ErrorMessage>
            )}
            {isOtpCorrect && (
                <SuccessMessage id={successMessageId} iconSize="16">
                    {successMessage}
                </SuccessMessage>
            )}
        </StyledOtpInputField>
    );
};

export default OtpInputField;
