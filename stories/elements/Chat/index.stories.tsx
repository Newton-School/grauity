import React, { useEffect, useRef, useState } from 'react';
import { ChatSuggestion } from 'ui/elements/Chat';
import { NSChatMessage, NSChatSuggestions, NSChatThread } from 'ui/index';

import { answerActions, assistantAvatar } from './actions';
import { ANSWER, suggestions } from './data';

export default {
    title: 'Elements/NSChatThread',
    component: NSChatThread,
};

interface StoryMessage {
    id: number;
    sender: 'user' | 'assistant';
    text: string;
}

const LiveConversation = () => {
    const [messages, setMessages] = useState<StoryMessage[]>([
        { id: 1, sender: 'user', text: 'How did orders change last month?' },
        { id: 2, sender: 'assistant', text: ANSWER },
    ]);
    const [streamedLength, setStreamedLength] = useState(ANSWER.length);
    const timer = useRef<ReturnType<typeof setInterval>>();
    const isStreaming = streamedLength < ANSWER.length;

    useEffect(() => {
        if (!isStreaming) {
            clearInterval(timer.current);
        }
    }, [isStreaming]);

    useEffect(() => () => clearInterval(timer.current), []);

    const handleSelect = ({ label }: ChatSuggestion) => {
        setMessages((current) => [
            ...current,
            { id: current.length + 1, sender: 'user', text: label },
            { id: current.length + 2, sender: 'assistant', text: ANSWER },
        ]);
        setStreamedLength(0);
        timer.current = setInterval(
            () => setStreamedLength((length) => length + 4),
            40
        );
    };

    return (
        <div style={{ height: 420, maxWidth: 640 }}>
            <NSChatThread>
                {messages.map(({ id, sender, text }, index) => {
                    const isLast = index === messages.length - 1;
                    return (
                        <NSChatMessage
                            key={id}
                            sender={sender}
                            avatar={sender === 'assistant' && assistantAvatar}
                            isStreaming={isLast && isStreaming}
                            actions={sender === 'assistant' && answerActions}
                        >
                            {isLast ? text.slice(0, streamedLength) : text}
                        </NSChatMessage>
                    );
                })}
                {!isStreaming && (
                    <NSChatSuggestions
                        suggestions={suggestions}
                        onSelect={handleSelect}
                    />
                )}
            </NSChatThread>
        </div>
    );
};

export const Conversation = () => <LiveConversation />;
