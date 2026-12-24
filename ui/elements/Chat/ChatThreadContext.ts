import { createContext } from 'react';

import { ChatMessageSender } from './types';

export interface ChatThreadContextValue {
    hasMessages: () => boolean;
    onMessageAdded: (
        element: HTMLElement,
        sender: ChatMessageSender,
        isFinished: boolean
    ) => void;
    onAnswerFinished: (element: HTMLElement) => void;
}

export const ChatThreadContext = createContext<ChatThreadContextValue | null>(
    null
);
