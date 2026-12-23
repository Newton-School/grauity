import React from 'react';

export interface PromptInputProps
    extends Omit<
        React.HTMLAttributes<HTMLDivElement>,
        'onChange' | 'defaultValue'
    > {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSend: (value: string) => void;
    onStop?: () => void;
    isStreaming?: boolean;
    isLoading?: boolean;
    isDisabled?: boolean;
    canSend?: boolean;
    maxLength?: number;
    maxRows?: number;
    placeholder?: string;
    name?: string;
    ariaLabel?: string;
    attachments?: React.ReactNode;
    tools?: React.ReactNode;
}
