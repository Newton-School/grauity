import React from 'react';

import { grauityIconName } from '../../core';

export type ChatMessageSender = 'user' | 'assistant' | 'system';

export interface ChatThreadProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    ariaLabel?: string;
    jumpToLatestLabel?: string;
}

export interface ChatMessageProps extends React.HTMLAttributes<HTMLElement> {
    sender: ChatMessageSender;
    children?: React.ReactNode;
    ariaLabel?: string;
    avatar?: React.ReactNode;
    actions?: React.ReactNode;
    isStreaming?: boolean;
    errorMessage?: React.ReactNode;
    onRetry?: () => void;
    retryLabel?: string;
}

export type ChatThinkingStepStatus = 'pending' | 'active' | 'done' | 'failed';

export interface ChatThinkingStep {
    id?: string;
    label: React.ReactNode;
    status?: ChatThinkingStepStatus;
}

export interface ChatThinkingProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onToggle'> {
    label?: string;
    isActive?: boolean;
    elapsedSeconds?: number;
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
}

export interface ChatSourcesProps extends React.HTMLAttributes<HTMLElement> {
    sources: ChatSource[];
    title?: string;
    onSourceClick?: (source: ChatSource, index: number) => void;
}

export interface ChatSuggestion {
    id?: string;
    label: string;
    icon?: grauityIconName;
}

export interface ChatSuggestionsProps
    extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect'> {
    suggestions: ChatSuggestion[];
    onSelect: (suggestion: ChatSuggestion, index: number) => void;
    isDisabled?: boolean;
    ariaLabel?: string;
}
