import React, { useEffect, useRef, useState } from 'react';
import { IconButton } from 'ui/elements/Button';
import {
    ChatMessage,
    ChatSource,
    ChatSources,
    ChatSuggestion,
    ChatSuggestions,
    ChatThinking,
    ChatThinkingStep,
    ChatThread,
} from 'ui/elements/Chat';

export default {
    title: 'Elements/Chat',
    component: ChatThread,
    subcomponents: { ChatMessage, ChatThinking, ChatSources, ChatSuggestions },
};

const ANSWER =
    'A binary search tree keeps every smaller key on the left and every larger key on the right. ' +
    'To search, compare the key with the current node and go left or right. ' +
    'Each comparison removes one subtree from the search, so a balanced tree needs about log n steps. ' +
    'If the keys arrive in sorted order, the tree becomes a list and a search needs n steps.';

const suggestions: ChatSuggestion[] = [
    { label: 'Show the code in Python', icon: 'code' },
    { label: 'Why does a sorted input make it slow?', icon: 'question-circle' },
    { label: 'Give me a practice question', icon: 'bulb' },
];

const sources: ChatSource[] = [
    {
        title: 'Lecture 12: Trees and traversal',
        url: '/lectures/12',
        description: 'Your course notes, slide 18',
    },
    {
        title: 'Binary search tree',
        url: 'https://en.wikipedia.org/wiki/Binary_search_tree',
    },
];

const steps: ChatThinkingStep[] = [
    { label: 'Read your question', status: 'done' },
    { label: 'Search Lecture 12', status: 'done' },
    { label: 'Run the sample code', status: 'active' },
    { label: 'Write the answer', status: 'pending' },
];

const answerActions = (
    <>
        <IconButton
            icon="copy"
            ariaLabel="Copy answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
        <IconButton
            icon="thumbs-up"
            ariaLabel="Good answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
        <IconButton
            icon="thumbs-down"
            ariaLabel="Bad answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
    </>
);

interface StoryMessage {
    id: number;
    sender: 'user' | 'assistant';
    text: string;
}

const LiveConversation = () => {
    const [messages, setMessages] = useState<StoryMessage[]>([
        { id: 1, sender: 'user', text: 'How does a binary search tree work?' },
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
            <ChatThread>
                {messages.map(({ id, sender, text }, index) => {
                    const isLast = index === messages.length - 1;
                    return (
                        <ChatMessage
                            key={id}
                            sender={sender}
                            isStreaming={isLast && isStreaming}
                            actions={sender === 'assistant' && answerActions}
                        >
                            {isLast ? text.slice(0, streamedLength) : text}
                        </ChatMessage>
                    );
                })}
                {!isStreaming && (
                    <ChatSuggestions
                        suggestions={suggestions}
                        onSelect={handleSelect}
                    />
                )}
            </ChatThread>
        </div>
    );
};

export const Conversation = () => <LiveConversation />;

export const MessageStates = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <ChatMessage sender="system">Today, 10:24</ChatMessage>
        <ChatMessage sender="user">
            How does a binary search tree work?
        </ChatMessage>
        <ChatMessage sender="assistant" isStreaming>
            A binary search tree keeps every smaller key on the
        </ChatMessage>
        <ChatMessage sender="assistant" actions={answerActions}>
            {ANSWER}
        </ChatMessage>
        <ChatMessage
            sender="user"
            errorMessage="Not sent. Check your connection."
            onRetry={() => {}}
        >
            Show the code in Python
        </ChatMessage>
        <ChatMessage
            sender="assistant"
            errorMessage="The answer stopped before the end."
            onRetry={() => {}}
        >
            A binary search tree keeps
        </ChatMessage>
    </div>
);

export const Thinking = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <ChatThinking />
        <ChatThinking
            label="Running the sample code"
            elapsedSeconds={14}
            steps={steps}
            defaultOpen
        />
        <ChatThinking
            label="Thought for 1m 5s"
            isActive={false}
            steps={steps.map((step) => ({ ...step, status: 'done' }))}
        />
    </div>
);

export const Sources = () => (
    <div style={{ maxWidth: 640 }}>
        <ChatSources sources={sources} />
    </div>
);

export const Suggestions = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <ChatSuggestions suggestions={suggestions} onSelect={() => {}} />
        <ChatSuggestions
            suggestions={suggestions}
            onSelect={() => {}}
            isDisabled
        />
    </div>
);
