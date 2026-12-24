import { PromptInputLabels } from './types';

export const PROMPT_INPUT_LABELS: PromptInputLabels = {
    send: 'Send message',
    stop: 'Stop response',
    count: (length, maxLength) =>
        length > maxLength
            ? `${length - maxLength} over the limit of ${maxLength}`
            : `${length}/${maxLength}`,
    tooLong: (maxLength) => `Message is longer than ${maxLength} characters`,
};
