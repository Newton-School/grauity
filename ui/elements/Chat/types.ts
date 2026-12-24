import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import type {
    ChatMessageSlot,
    ChatSourcesSlot,
    ChatSuggestionsSlot,
    ChatThinkingSlot,
    ChatThreadSlot,
} from './config';

export type ChatMessageSender = 'user' | 'assistant' | 'system';

export interface ChatThreadProps
    extends React.HTMLAttributes<HTMLDivElement>,
        SlotProps<ChatThreadSlot> {
    children?: React.ReactNode;
    ariaLabel?: string;
    jumpToLatestText?: string;
    jumpToLatestIcon?: IconValue;
}

export interface ChatMessageProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
        SlotProps<ChatMessageSlot> {
    sender: ChatMessageSender;
    children?: React.ReactNode;
    ariaLabel?: string;
    avatar?: React.ReactNode;
    name?: React.ReactNode;
    timestamp?: React.ReactNode;
    variant?: 'bubble' | 'plain';
    color?: ComponentColor;
    attachments?: React.ReactNode;
    actions?: React.ReactNode;
    showActionsOnHover?: boolean;
    shouldAnimateOnMount?: boolean;
    isStreaming?: boolean;
    errorMessage?: React.ReactNode;
    errorIcon?: IconValue;
    onRetry?: () => void;
    retryText?: string;
    retryIcon?: IconValue;
}

export type ChatThinkingStepStatus = 'pending' | 'active' | 'done' | 'failed';

export interface ChatThinkingStep {
    id?: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    status?: ChatThinkingStepStatus;
    statusLabel?: string;
    icon?: IconValue;
}

export interface ChatThinkingProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onToggle'>,
        SlotProps<ChatThinkingSlot> {
    label?: string;
    icon?: IconValue;
    toggleIcon?: IconValue;
    isActive?: boolean;
    elapsedSeconds?: number;
    formatElapsed?: (elapsedSeconds: number) => string;
    steps?: ChatThinkingStep[];
    isOpen?: boolean;
    defaultOpen?: boolean;
    onToggle?: (isOpen: boolean) => void;
}

export interface ChatSource {
    id?: string;
    title: string;
    url: string;
    description?: React.ReactNode;
    icon?: IconValue;
}

export interface ChatSourcesProps
    extends React.HTMLAttributes<HTMLElement>,
        SlotProps<ChatSourcesSlot> {
    sources: ChatSource[];
    title?: string;
    layout?: 'cards' | 'list';
    newTabLabel?: string;
    renderSource?: (source: ChatSource, index: number) => React.ReactNode;
    onSourceClick?: (source: ChatSource, index: number) => void;
}

export interface ChatSuggestion {
    id?: string;
    label: string;
    description?: React.ReactNode;
    icon?: IconValue;
}

export interface ChatSuggestionsProps
    extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect'>,
        SlotProps<ChatSuggestionsSlot> {
    suggestions: ChatSuggestion[];
    onSelect: (suggestion: ChatSuggestion, index: number) => void;
    layout?: 'wrap' | 'stack';
    isDisabled?: boolean;
    ariaLabel?: string;
}
