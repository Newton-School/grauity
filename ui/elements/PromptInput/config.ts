import { createConfigurable } from '../../config';

export type PromptInputSlot =
    | 'attachments'
    | 'box'
    | 'counter'
    | 'focusFrame'
    | 'footer'
    | 'helper'
    | 'light'
    | 'submit'
    | 'textArea'
    | 'textWrapper'
    | 'tools';

export const { configure: configurePromptInput, useSlot: usePromptInputSlot } =
    createConfigurable<PromptInputSlot>('PromptInput');
