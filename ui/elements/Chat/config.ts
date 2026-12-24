import { createConfigurable } from '../../config';

export type ChatMessageSlot =
    | 'actions'
    | 'attachments'
    | 'avatar'
    | 'body'
    | 'caret'
    | 'content'
    | 'error'
    | 'header'
    | 'name';

export const { configure: configureChatMessage, useSlot: useChatMessageSlot } =
    createConfigurable<ChatMessageSlot>('ChatMessage');

export type ChatSourcesSlot =
    | 'link'
    | 'list'
    | 'mark'
    | 'meta'
    | 'source'
    | 'text'
    | 'title';

export const { configure: configureChatSources, useSlot: useChatSourcesSlot } =
    createConfigurable<ChatSourcesSlot>('ChatSources');

export type ChatSuggestionsSlot = 'button' | 'description' | 'text';

export const {
    configure: configureChatSuggestions,
    useSlot: useChatSuggestionsSlot,
} = createConfigurable<ChatSuggestionsSlot>('ChatSuggestions');

export type ChatThinkingSlot =
    | 'chevron'
    | 'elapsed'
    | 'header'
    | 'label'
    | 'orbitLoader'
    | 'step'
    | 'stepDescription'
    | 'stepIcon'
    | 'stepText'
    | 'steps'
    | 'toggle';

export const {
    configure: configureChatThinking,
    useSlot: useChatThinkingSlot,
} = createConfigurable<ChatThinkingSlot>('ChatThinking');

export type ChatThreadSlot =
    | 'jumpButton'
    | 'jumpToLatest'
    | 'messages'
    | 'viewport';

export const { configure: configureChatThread, useSlot: useChatThreadSlot } =
    createConfigurable<ChatThreadSlot>('ChatThread');
