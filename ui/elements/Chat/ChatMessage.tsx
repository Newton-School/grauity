import React, {
    forwardRef,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

import Button from '../Button';
import { IconSlot } from '../Icon';
import {
    StyledActions,
    StyledAttachments,
    StyledAvatar,
    StyledBody,
    StyledCaret,
    StyledChatMessage,
    StyledContent,
    StyledError,
    StyledMessageHeader,
    StyledMessageName,
} from './ChatMessage.styles';
import { ChatThreadContext } from './ChatThreadContext';
import { configureChatMessage, useChatMessageSlot } from './config';
import { MESSAGE_LABELS } from './constants';
import { ChatMessageProps } from './types';

const ChatMessage = forwardRef<HTMLElement, ChatMessageProps>((props, ref) => {
    const {
        sender,
        children,
        ariaLabel = MESSAGE_LABELS[sender],
        avatar,
        name,
        timestamp,
        variant = sender === 'user' ? 'bubble' : 'plain',
        color = sender === 'user' ? 'brand' : 'neutral',
        attachments,
        actions,
        showActionsOnHover = false,
        shouldAnimateOnMount = true,
        isStreaming = false,
        errorMessage,
        errorIcon = 'exclamation-circle',
        onRetry,
        retryText = 'Retry',
        retryIcon = 'refresh',
        ...rest
    } = props;
    const slot = useChatMessageSlot();

    const thread = useContext(ChatThreadContext);
    const [isNew] = useState(() => thread?.hasMessages() ?? false);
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
            {...slot('root')}
            {...rest}
            ref={ref}
            aria-label={ariaLabel}
            aria-busy={isStreaming}
            data-chat-message={sender}
            $sender={sender}
        >
            {avatar && (
                <StyledAvatar {...slot('avatar')}>{avatar}</StyledAvatar>
            )}
            <StyledBody
                {...slot('body')}
                $sender={sender}
                $isNew={shouldAnimateOnMount && isNew}
            >
                {(name || timestamp) && (
                    <StyledMessageHeader {...slot('header')}>
                        {name && (
                            <StyledMessageName {...slot('name')}>
                                {name}
                            </StyledMessageName>
                        )}
                        {timestamp}
                    </StyledMessageHeader>
                )}
                {attachments && (
                    <StyledAttachments {...slot('attachments')}>
                        {attachments}
                    </StyledAttachments>
                )}
                <StyledContent
                    {...slot('content')}
                    ref={contentRef}
                    $sender={sender}
                    $isBubble={variant === 'bubble' && sender !== 'system'}
                    $color={color}
                    $isPlainText={typeof children === 'string'}
                >
                    {children}
                    {isStreaming && (
                        <StyledCaret {...slot('caret')} aria-hidden="true" />
                    )}
                </StyledContent>
                {errorMessage && (
                    <StyledError {...slot('error')} role="alert">
                        <IconSlot
                            icon={errorIcon}
                            size="16"
                            color="currentColor"
                        />
                        <span>{errorMessage}</span>
                        {onRetry && (
                            <Button
                                variant="text"
                                color="error"
                                size="small"
                                icon={retryIcon}
                                iconSize="16"
                                onClick={() => onRetry()}
                            >
                                {retryText}
                            </Button>
                        )}
                    </StyledError>
                )}
                {actions && !isStreaming && (
                    <StyledActions
                        {...slot('actions')}
                        $hasHover={showActionsOnHover}
                    >
                        {actions}
                    </StyledActions>
                )}
            </StyledBody>
        </StyledChatMessage>
    );
});

ChatMessage.displayName = 'NSChatMessage';

export default configureChatMessage(ChatMessage);
