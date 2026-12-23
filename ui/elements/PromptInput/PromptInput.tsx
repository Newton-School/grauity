import React, { forwardRef, useId, useRef } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import { IconButton } from '../Button';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledAttachments,
    StyledCounter,
    StyledFocusFrame,
    StyledFooter,
    StyledPromptInput,
    StyledSubmit,
    StyledTextArea,
    StyledTextWrapper,
    StyledTools,
} from './PromptInput.styles';
import { PromptInputProps } from './types';

const IME_KEY_CODE = 229;

const getCounterText = (length: number, maxLength: number) =>
    length > maxLength
        ? `${length - maxLength} over the limit of ${maxLength}`
        : `${length}/${maxLength}`;

const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
    (props, ref) => {
        const {
            value: valueProp,
            defaultValue = '',
            onChange,
            onSend,
            onStop,
            isStreaming = false,
            isLoading = false,
            isDisabled = false,
            canSend,
            maxLength,
            maxRows = 8,
            placeholder = 'Ask a question',
            name,
            ariaLabel = 'Message',
            attachments,
            tools,
            ...rest
        } = props;

        const counterId = useId();
        const textAreaRef = useRef<HTMLTextAreaElement>(null);
        const mergedRef = useMergedRefs(textAreaRef, ref);
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );

        const hasLimit = typeof maxLength === 'number';
        const isTooLong = hasLimit && value.length > maxLength;
        const isSendable =
            (canSend ?? value.trim() !== '') &&
            !isTooLong &&
            !isDisabled &&
            !isLoading &&
            !isStreaming;

        const handleSend = () => {
            if (!isSendable) {
                return;
            }
            onSend?.(value);
            setValue('');
            textAreaRef.current?.focus();
        };

        const handleStop = (event: React.MouseEvent) => {
            if (event.detail > 1) {
                return;
            }
            onStop?.();
            textAreaRef.current?.focus();
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLTextAreaElement>
        ) => {
            const isComposing =
                event.nativeEvent.isComposing || event.keyCode === IME_KEY_CODE;
            if (event.key !== 'Enter' || event.shiftKey || isComposing) {
                return;
            }
            event.preventDefault();
            handleSend();
        };

        return (
            <StyledPromptInput
                {...rest}
                $isInvalid={isTooLong}
                $isDisabled={isDisabled}
            >
                {attachments && (
                    <StyledAttachments>{attachments}</StyledAttachments>
                )}
                <StyledTextWrapper data-value={value} $maxRows={maxRows}>
                    <StyledTextArea
                        ref={mergedRef}
                        rows={1}
                        $isInvalid={isTooLong}
                        name={name}
                        value={value}
                        placeholder={placeholder}
                        disabled={isDisabled}
                        aria-label={ariaLabel}
                        aria-invalid={isTooLong || undefined}
                        aria-describedby={hasLimit ? counterId : undefined}
                        onChange={(event) => setValue(event.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <StyledFocusFrame />
                </StyledTextWrapper>
                <StyledFooter>
                    {tools && <StyledTools>{tools}</StyledTools>}
                    <StyledSubmit>
                        {hasLimit && (
                            <StyledCounter
                                id={counterId}
                                $isInvalid={isTooLong}
                            >
                                {getCounterText(value.length, maxLength)}
                            </StyledCounter>
                        )}
                        <VisuallyHidden role="status">
                            {isTooLong
                                ? `Message is longer than ${maxLength} characters`
                                : ''}
                        </VisuallyHidden>
                        <IconButton
                            size="small"
                            iconSize="20"
                            icon={isStreaming ? 'square-filled' : 'arrow-up'}
                            ariaLabel={
                                isStreaming ? 'Stop response' : 'Send message'
                            }
                            loading={isLoading && !isStreaming}
                            disabled={!isStreaming && !isSendable}
                            onClick={isStreaming ? handleStop : handleSend}
                        />
                    </StyledSubmit>
                </StyledFooter>
            </StyledPromptInput>
        );
    }
);

PromptInput.displayName = 'PromptInput';

export default PromptInput;
