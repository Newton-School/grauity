import React, { forwardRef, useContext, useEffect, useRef } from 'react';

import Button from '../Button';
import { Icon } from '../Icon';
import Typography from '../Typography';
import {
    StyledActions,
    StyledAvatar,
    StyledBody,
    StyledCaret,
    StyledChatMessage,
    StyledContent,
    StyledError,
} from './ChatMessage.styles';
import { ChatThreadContext } from './ChatThreadContext';
import { MESSAGE_LABELS } from './constants';
import { ChatMessageProps } from './types';

const ERROR_COLOR = 'var(--text-emphasis-error-default, #d22d3a)';

const ChatMessage = forwardRef<HTMLElement, ChatMessageProps>((props, ref) => {
    const {
        sender,
        children,
        ariaLabel = MESSAGE_LABELS[sender],
        avatar,
        actions,
        isStreaming = false,
        errorMessage,
        onRetry,
        retryLabel = 'Retry',
        ...rest
    } = props;

    const thread = useContext(ChatThreadContext);
    const contentRef = useRef<HTMLDivElement>(null);
    const isAdded = useRef(false);
    const wasStreaming = useRef(isStreaming);
    const isFinished = !isStreaming && !errorMessage;

    useEffect(() => {
        if (!isAdded.current) {
            isAdded.current = true;
            thread?.onMessageAdded(contentRef.current, sender, isFinished);
        } else if (
            wasStreaming.current &&
            isFinished &&
            sender === 'assistant'
        ) {
            thread?.onAnswerFinished(contentRef.current);
        }
        wasStreaming.current = isStreaming;
    }, [isStreaming, isFinished]);

    return (
        <StyledChatMessage
            {...rest}
            ref={ref}
            aria-label={ariaLabel}
            aria-busy={isStreaming}
            data-chat-message={sender}
            $sender={sender}
        >
            {avatar && <StyledAvatar>{avatar}</StyledAvatar>}
            <StyledBody $sender={sender}>
                <StyledContent
                    ref={contentRef}
                    $sender={sender}
                    $isPlainText={typeof children === 'string'}
                >
                    {children}
                    {isStreaming && <StyledCaret aria-hidden="true" />}
                </StyledContent>
                {errorMessage && (
                    <StyledError role="alert">
                        <Icon
                            name="exclamation-circle"
                            size="16"
                            color={ERROR_COLOR}
                        />
                        <Typography
                            variant="paragraph-md-p3"
                            as="span"
                            color={ERROR_COLOR}
                        >
                            {errorMessage}
                        </Typography>
                        {onRetry && (
                            <Button
                                variant="tertiary"
                                color="error"
                                size="small"
                                icon="refresh"
                                iconSize="16"
                                onClick={() => onRetry()}
                            >
                                {retryLabel}
                            </Button>
                        )}
                    </StyledError>
                )}
                {actions && !isStreaming && (
                    <StyledActions>{actions}</StyledActions>
                )}
            </StyledBody>
        </StyledChatMessage>
    );
});

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage;
