import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type PromptInputSlot } from './config';

export interface PromptInputLabels {
    send: string;
    stop: string;
    count: (length: number, maxLength: number) => string;
    tooLong: (maxLength: number) => string;
}

export interface PromptInputState {
    value: string;
    isSendable: boolean;
    isStreaming: boolean;
    send: () => void;
    stop: () => void;
}

export interface PromptInputProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'onChange' | 'defaultValue'
        >,
        SlotProps<PromptInputSlot> {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSend: (value: string) => void;
    onStop?: () => void;
    isStreaming?: boolean;
    showStreamingLight?: boolean;
    loading?: boolean;
    isDisabled?: boolean;
    canSend?: boolean;
    maxLength?: number;
    maxRows?: number;
    placeholder?: string;
    name?: string;
    ariaLabel?: string;
    attachments?: React.ReactNode;
    tools?: React.ReactNode;
    helpMessage?: React.ReactNode;
    sendIcon?: IconValue;
    stopIcon?: IconValue;
    renderSubmit?: (state: PromptInputState) => React.ReactNode;
    labels?: Partial<PromptInputLabels>;
}
