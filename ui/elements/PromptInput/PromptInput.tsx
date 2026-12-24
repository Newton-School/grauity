import React, { forwardRef, useId, useRef } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import { isComposing } from '../../helpers';
import { IconButton } from '../Button';
import IconSwap from '../IconSwap';
import VisuallyHidden from '../VisuallyHidden';
import { configurePromptInput, usePromptInputSlot } from './config';
import { PROMPT_INPUT_LABELS } from './constants';
import {
    StyledAttachments,
    StyledCounter,
    StyledFocusFrame,
    StyledFooter,
    StyledHelper,
    StyledPromptInput,
    StyledPromptInputBox,
    StyledStreamingLight,
    StyledSubmit,
    StyledTextArea,
    StyledTextWrapper,
    StyledTools,
} from './PromptInput.styles';
import { PromptInputProps } from './types';

const SUBMIT_BUTTON_STYLE = { borderRadius: '50%' };

const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
    (props, ref) => {
        const {
            value: valueProp,
            defaultValue = '',
            onChange,
            onSend,
            onStop,
            isStreaming = false,
            showStreamingLight = true,
            loading = false,
            isDisabled = false,
            canSend,
            maxLength,
            maxRows = 8,
            placeholder = 'Ask a question',
            name,
            ariaLabel = 'Message',
            attachments,
            tools,
            helpMessage,
            sendIcon = 'arrow-up',
            stopIcon = 'square-filled',
            renderSubmit,
            labels,
            ...rest
        } = props;
        const slot = usePromptInputSlot();

        const texts = { ...PROMPT_INPUT_LABELS, ...labels };

        const counterId = useId();
        const helperId = useId();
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
            !loading &&
            !isStreaming;

        const handleSend = () => {
            if (!isSendable) {
                return;
            }
            onSend?.(value);
            setValue('');
            textAreaRef.current?.focus();
        };

        const stop = () => {
            onStop?.();
            textAreaRef.current?.focus();
        };

        const handleStop = (event: React.MouseEvent) => {
            if (event.detail <= 1) {
                stop();
            }
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLTextAreaElement>
        ) => {
            if (event.key !== 'Enter' || event.shiftKey || isComposing(event)) {
                return;
            }
            event.preventDefault();
            handleSend();
        };

        const describedBy = [hasLimit && counterId, helpMessage && helperId]
            .filter(Boolean)
            .join(' ');

        return (
            <StyledPromptInput {...slot('root')} {...rest}>
                <StyledPromptInputBox
                    {...slot('box')}
                    $isInvalid={isTooLong}
                    $isDisabled={isDisabled}
                >
                    {isStreaming && showStreamingLight && (
                        <StyledStreamingLight
                            {...slot('light')}
                            aria-hidden="true"
                        />
                    )}
                    {attachments && (
                        <StyledAttachments {...slot('attachments')}>
                            {attachments}
                        </StyledAttachments>
                    )}
                    <StyledTextWrapper
                        {...slot('textWrapper')}
                        data-value={value}
                        $maxRows={maxRows}
                    >
                        <StyledTextArea
                            {...slot('textArea')}
                            ref={mergedRef}
                            rows={1}
                            $isInvalid={isTooLong}
                            name={name}
                            value={value}
                            placeholder={placeholder}
                            disabled={isDisabled}
                            aria-label={ariaLabel}
                            aria-invalid={isTooLong || undefined}
                            aria-describedby={describedBy || undefined}
                            onChange={(event) => setValue(event.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <StyledFocusFrame {...slot('focusFrame')} />
                    </StyledTextWrapper>
                    <StyledFooter {...slot('footer')}>
                        {tools && (
                            <StyledTools {...slot('tools')}>
                                {tools}
                            </StyledTools>
                        )}
                        <StyledSubmit {...slot('submit')}>
                            {hasLimit && (
                                <StyledCounter
                                    {...slot('counter')}
                                    id={counterId}
                                    $isInvalid={isTooLong}
                                >
                                    {texts.count(value.length, maxLength)}
                                </StyledCounter>
                            )}
                            <VisuallyHidden role="status">
                                {isTooLong ? texts.tooLong(maxLength) : ''}
                            </VisuallyHidden>
                            {renderSubmit ? (
                                renderSubmit({
                                    value,
                                    isSendable,
                                    isStreaming,
                                    send: handleSend,
                                    stop,
                                })
                            ) : (
                                <IconButton
                                    size="small"
                                    iconSize="20"
                                    icon={
                                        <IconSwap
                                            icon={
                                                isStreaming
                                                    ? stopIcon
                                                    : sendIcon
                                            }
                                            size={isStreaming ? '12' : '20'}
                                        />
                                    }
                                    ariaLabel={
                                        isStreaming ? texts.stop : texts.send
                                    }
                                    style={SUBMIT_BUTTON_STYLE}
                                    loading={loading && !isStreaming}
                                    disabled={!isStreaming && !isSendable}
                                    onClick={
                                        isStreaming ? handleStop : handleSend
                                    }
                                />
                            )}
                        </StyledSubmit>
                    </StyledFooter>
                </StyledPromptInputBox>
                {helpMessage && (
                    <StyledHelper {...slot('helper')} id={helperId}>
                        {helpMessage}
                    </StyledHelper>
                )}
            </StyledPromptInput>
        );
    }
);

PromptInput.displayName = 'NSPromptInput';

export default configurePromptInput(PromptInput);
