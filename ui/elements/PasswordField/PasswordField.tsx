import React, { forwardRef, useId, useState } from 'react';

import { useControllableState } from '../../../hooks';
import { IconButton } from '../Button';
import TextField from '../Form/TextField';
import IconSwap from '../IconSwap';
import { configurePasswordField, usePasswordFieldSlot } from './config';
import PasswordChecks from './PasswordChecks';
import { StyledPasswordField } from './PasswordField.styles';
import { PasswordFieldProps } from './types';

const TOGGLE_BUTTON_STYLE = { width: 24, height: 24 };

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
    (props, ref) => {
        const {
            value: valueProp,
            defaultValue = '',
            onChange,
            autoComplete = 'current-password',
            isDisabled = false,
            showIcon = 'eye-on',
            hideIcon = 'eye-off',
            toggleLabel = 'Show password',
            getStrength,
            maxStrength = 4,
            strengthLabel = 'Password strength',
            requirements,
            requirementMetLabel = 'Met:',
            requirementNotMetLabel = 'Not met:',
            className,
            style,
            'aria-describedby': describedByProp,
            ...rest
        } = props;
        const slot = usePasswordFieldSlot();

        const requirementsId = useId();
        const describedBy = [
            describedByProp,
            requirements?.length > 0 && requirementsId,
        ]
            .filter(Boolean)
            .join(' ');
        const [isVisible, setIsVisible] = useState(false);
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );

        return (
            <StyledPasswordField
                {...slot('root')}
                className={className}
                style={style}
            >
                <TextField
                    autoCapitalize="none"
                    spellCheck={false}
                    {...rest}
                    aria-describedby={describedBy || undefined}
                    ref={ref}
                    type={isVisible ? 'text' : 'password'}
                    autoComplete={autoComplete}
                    value={value}
                    isDisabled={isDisabled}
                    onChange={(event) => setValue(event.target.value)}
                    adornments={{
                        end: (
                            <IconButton
                                icon={
                                    <IconSwap
                                        icon={isVisible ? hideIcon : showIcon}
                                    />
                                }
                                iconSize="20"
                                size="extra-small"
                                variant="tertiary"
                                color="neutral"
                                ariaLabel={toggleLabel}
                                aria-pressed={isVisible}
                                style={TOGGLE_BUTTON_STYLE}
                                disabled={isDisabled}
                                onClick={() => setIsVisible(!isVisible)}
                            />
                        ),
                    }}
                />
                <PasswordChecks
                    value={value ?? ''}
                    getStrength={getStrength}
                    maxStrength={maxStrength}
                    strengthLabel={strengthLabel}
                    requirements={requirements}
                    requirementMetLabel={requirementMetLabel}
                    requirementNotMetLabel={requirementNotMetLabel}
                    requirementsId={requirementsId}
                />
            </StyledPasswordField>
        );
    }
);

PasswordField.displayName = 'NSPasswordField';

export default configurePasswordField(PasswordField);
