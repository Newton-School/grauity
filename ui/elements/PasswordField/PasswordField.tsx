import React, { forwardRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
import { IconButton } from '../Button';
import TextField from '../Form/TextField';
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
            ...rest
        } = props;
        const [isVisible, setIsVisible] = useState(false);
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );

        return (
            <TextField
                autoCapitalize="none"
                spellCheck={false}
                {...rest}
                ref={ref}
                type={isVisible ? 'text' : 'password'}
                autoComplete={autoComplete}
                value={value}
                isDisabled={isDisabled}
                onChange={(event) => setValue(event.target.value)}
                adornments={{
                    end: (
                        <IconButton
                            icon={isVisible ? 'eye-off' : 'eye-on'}
                            iconSize="20"
                            size="extra-small"
                            variant="tertiary"
                            color="neutral"
                            ariaLabel="Show password"
                            aria-pressed={isVisible}
                            style={TOGGLE_BUTTON_STYLE}
                            disabled={isDisabled}
                            onClick={() => setIsVisible(!isVisible)}
                        />
                    ),
                }}
            />
        );
    }
);

PasswordField.displayName = 'PasswordField';

export default PasswordField;
