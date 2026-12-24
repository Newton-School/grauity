import React, {
    forwardRef,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

import VisuallyHidden from '../VisuallyHidden';
import {
    StyledChatThread,
    StyledJumpButton,
    StyledJumpToLatest,
    StyledMessages,
    StyledViewport,
} from './ChatThread.styles';
import { ChatThreadContext, ChatThreadContextValue } from './ChatThreadContext';
import { configureChatThread, useChatThreadSlot } from './config';
import { ChatThreadProps } from './types';
import {
    getMessages,
    getReadableText,
    isAfterMessage,
    isLastMessage,
} from './utils';

const BOTTOM_THRESHOLD = 32;

const ChatThread = forwardRef<HTMLDivElement, ChatThreadProps>((props, ref) => {
    const {
        children,
        ariaLabel = 'Conversation',
        jumpToLatestText = 'Jump to latest',
        jumpToLatestIcon = 'arrow-down',
        ...rest
    } = props;
    const slot = useChatThreadSlot();

    const viewportRef = useRef<HTMLDivElement | null>(null);
    const messagesRef = useRef<HTMLDivElement>(null);
    const isFollowing = useRef(true);
    const lastScrollTop = useRef(0);
    const lastMessage = useRef<Element | null>(null);
    const [isBehind, setIsBehind] = useState(false);
    const [announcement, setAnnouncement] = useState({ id: 0, text: '' });

    const scrollToLatest = useCallback(() => {
        const viewport = viewportRef.current;
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
            lastScrollTop.current = viewport.scrollTop;
        }
        isFollowing.current = true;
        setIsBehind(false);
    }, []);

    const handleViewportRef = useCallback((node: HTMLDivElement | null) => {
        viewportRef.current = node;
        if (node) {
            Object.assign(node, {
                scrollTop: node.scrollHeight,
            });
            lastScrollTop.current = node.scrollTop;
        }
    }, []);

    const handleScroll = () => {
        const { scrollTop, scrollHeight, clientHeight } = viewportRef.current;
        const distance = scrollHeight - scrollTop - clientHeight;
        const isMovingUp = scrollTop < lastScrollTop.current;
        if (distance <= 1 || (!isMovingUp && distance <= BOTTOM_THRESHOLD)) {
            isFollowing.current = true;
        } else if (isMovingUp) {
            isFollowing.current = false;
        }
        lastScrollTop.current = scrollTop;
        setIsBehind(!isFollowing.current && distance > BOTTOM_THRESHOLD);
    };

    useEffect(() => {
        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }
        const viewport = viewportRef.current;
        const observer = new ResizeObserver(() => {
            if (isFollowing.current) {
                scrollToLatest();
                return;
            }
            const { scrollTop, scrollHeight, clientHeight } = viewport;
            setIsBehind(
                scrollHeight - scrollTop - clientHeight > BOTTOM_THRESHOLD
            );
        });
        observer.observe(viewport);
        observer.observe(messagesRef.current);
        return () => observer.disconnect();
    }, [scrollToLatest]);

    const contextValue = useMemo<ChatThreadContextValue>(() => {
        const announce = (element: HTMLElement) =>
            setAnnouncement(({ id }) => ({
                id: id + 1,
                text: getReadableText(element),
            }));
        return {
            hasMessages: () => lastMessage.current !== null,
            onMessageAdded: (element, sender, isFinished) => {
                if (!lastMessage.current) {
                    return;
                }
                const messages = getMessages(messagesRef.current);
                if (sender === 'user') {
                    if (
                        isAfterMessage(messages, element, lastMessage.current)
                    ) {
                        scrollToLatest();
                    }
                } else if (
                    sender === 'assistant' &&
                    isFinished &&
                    isLastMessage(messages, element)
                ) {
                    announce(element);
                }
            },
            onAnswerFinished: announce,
        };
    }, [scrollToLatest]);

    useEffect(() => {
        const messages = getMessages(messagesRef.current);
        lastMessage.current = messages[messages.length - 1] ?? null;
    });

    const handleJump = () => {
        scrollToLatest();
        viewportRef.current?.focus({ preventScroll: true });
    };

    return (
        <ChatThreadContext.Provider value={contextValue}>
            <StyledChatThread {...slot('root')} {...rest} ref={ref}>
                <StyledViewport
                    {...slot('viewport')}
                    ref={handleViewportRef}
                    role="log"
                    aria-live="off"
                    aria-label={ariaLabel}
                    onScroll={handleScroll}
                >
                    <StyledMessages {...slot('messages')} ref={messagesRef}>
                        {children}
                    </StyledMessages>
                </StyledViewport>
                {isBehind && (
                    <StyledJumpToLatest {...slot('jumpToLatest')}>
                        <StyledJumpButton
                            {...slot('jumpButton')}
                            variant="secondary"
                            color="neutral"
                            size="small"
                            icon={jumpToLatestIcon}
                            iconSize="16"
                            onClick={handleJump}
                        >
                            {jumpToLatestText}
                        </StyledJumpButton>
                    </StyledJumpToLatest>
                )}
                <VisuallyHidden role="status">
                    {announcement.text && (
                        <span key={announcement.id}>{announcement.text}</span>
                    )}
                </VisuallyHidden>
            </StyledChatThread>
        </ChatThreadContext.Provider>
    );
});

ChatThread.displayName = 'NSChatThread';

export default configureChatThread(ChatThread);
