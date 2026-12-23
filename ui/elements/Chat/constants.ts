import { grauityIconName } from '../../core';
import { ChatMessageSender, ChatThinkingStepStatus } from './types';

export const MESSAGE_LABELS: Record<ChatMessageSender, string> = {
    user: 'You',
    assistant: 'Assistant',
    system: 'System',
};

export const STEP_STATUS: Record<
    ChatThinkingStepStatus,
    { icon: grauityIconName; color: string; text: string }
> = {
    pending: {
        icon: 'circle',
        color: 'var(--text-emphasis-primary-disabled, #8c95a6)',
        text: 'Not started',
    },
    active: {
        icon: 'dot-circle',
        color: 'var(--text-emphasis-brand-default, #0673f9)',
        text: 'In progress',
    },
    done: {
        icon: 'check-circle-filled',
        color: 'var(--text-emphasis-success-default, #007a51)',
        text: 'Done',
    },
    failed: {
        icon: 'close-circle-filled',
        color: 'var(--text-emphasis-error-default, #d22d3a)',
        text: 'Failed',
    },
};
