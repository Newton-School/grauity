import React, { forwardRef, useRef } from 'react';

import { useMergedRefs } from '../../../../hooks';
import { withDefaultProps } from '../../../config';
import { ErrorMessage } from '../ErrorMessage';
import { HelpMessage } from '../HelpMessage';
import { Label } from '../Label';
import { useFieldMessages } from '../useFieldMessages';
import { getDomProps } from '../utils';
import { StyledTextArea, StyledTextAreaFieldContainer } from './index.styles';
import { TextAreaProps } from './types';
import { useAutoResize } from './useAutoResize';

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    (props, ref) => {
        const {
            id,
            name,
            value = '',
            label,
            size = 'medium',
            placeholder,
            helpMessage,
            errorMessage,
            maxLength,
            shouldEnforceMaxLength = false,
            isRequired = false,
            isReadOnly = false,
            isDisabled = false,
            autoFocus = false,
            autoComplete = 'on',
            cols = 4,
            rows = 3,
            shouldAutoResize = false,
            maxRows,
            onChange = () => {},
            onClick = () => {},
            onBlur = () => {},
            onKeyDown = () => {},
            onFocus = () => {},
            color = 'brand',
            className,
            'aria-describedby': describedBy,
            ...rest
        } = props;

        const fieldId = id ?? name;
        const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
            useFieldMessages({
                hasHelpMessage: !!helpMessage,
                hasErrorMessage: !!errorMessage,
                describedBy,
            });

        const textAreaRef = useRef<HTMLTextAreaElement>(null);
        const mergedRef = useMergedRefs(ref, textAreaRef);

        useAutoResize(textAreaRef, {
            isEnabled: shouldAutoResize,
            value,
            rows,
            maxRows,
        });

        const handleInputClick = (
            event: React.MouseEvent<HTMLTextAreaElement, MouseEvent>
        ) => {
            onClick(event);
        };

        const handleInputChange = (
            event: React.ChangeEvent<HTMLTextAreaElement>
        ) => {
            onChange(event);
        };

        const handleInputBlur = (
            event: React.FocusEvent<HTMLTextAreaElement>
        ) => {
            onBlur(event);
        };

        return (
            <StyledTextAreaFieldContainer className={className}>
                {label && (
                    <Label
                        name={fieldId}
                        isRequired={isRequired}
                        color={color === 'brand' ? 'primary' : color}
                    >
                        {label}
                    </Label>
                )}
                <StyledTextArea
                    aria-invalid={ariaInvalid}
                    aria-required={isRequired || undefined}
                    tabIndex={0}
                    {...getDomProps(rest)}
                    aria-describedby={ariaDescribedBy}
                    ref={mergedRef}
                    id={fieldId}
                    name={name}
                    maxLength={shouldEnforceMaxLength ? maxLength : undefined}
                    placeholder={placeholder}
                    value={value}
                    disabled={isDisabled}
                    readOnly={isReadOnly}
                    onClick={handleInputClick}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    onKeyDown={onKeyDown}
                    onFocus={onFocus}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    cols={cols}
                    rows={rows}
                    $size={size}
                    $color={color}
                    $shouldAutoResize={shouldAutoResize}
                />
                {helpMessage && (
                    <HelpMessage
                        id={helpMessageId}
                        currentLength={value?.length}
                        maxLength={maxLength}
                    >
                        {helpMessage}
                    </HelpMessage>
                )}
                {errorMessage && (
                    <ErrorMessage id={errorMessageId}>
                        {errorMessage}
                    </ErrorMessage>
                )}
            </StyledTextAreaFieldContainer>
        );
    }
);

export default withDefaultProps('TextArea', TextArea);
