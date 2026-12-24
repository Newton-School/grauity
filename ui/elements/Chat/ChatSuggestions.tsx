import React, { forwardRef } from 'react';

import { IconSlot } from '../Icon';
import {
    StyledChatSuggestions,
    StyledSuggestionButton,
    StyledSuggestionDescription,
    StyledSuggestionText,
} from './ChatSuggestions.styles';
import { configureChatSuggestions, useChatSuggestionsSlot } from './config';
import { ChatSuggestionsProps } from './types';

const ChatSuggestions = forwardRef<HTMLUListElement, ChatSuggestionsProps>(
    (props, ref) => {
        const {
            suggestions,
            onSelect,
            layout = 'wrap',
            isDisabled = false,
            ariaLabel = 'Suggestions',
            ...rest
        } = props;
        const slot = useChatSuggestionsSlot();

        if (!suggestions?.length) {
            return null;
        }

        return (
            <StyledChatSuggestions
                {...slot('root')}
                {...rest}
                ref={ref}
                aria-label={ariaLabel}
                $layout={layout}
            >
                {suggestions.map((suggestion, index) => (
                    <li key={suggestion.id ?? index}>
                        <StyledSuggestionButton
                            {...slot('button')}
                            type="button"
                            disabled={isDisabled}
                            onClick={() => onSelect(suggestion, index)}
                        >
                            <IconSlot
                                icon={suggestion.icon}
                                size="16"
                                color="currentColor"
                            />
                            <StyledSuggestionText {...slot('text')}>
                                {suggestion.label}
                                {suggestion.description && (
                                    <StyledSuggestionDescription
                                        {...slot('description')}
                                    >
                                        {suggestion.description}
                                    </StyledSuggestionDescription>
                                )}
                            </StyledSuggestionText>
                        </StyledSuggestionButton>
                    </li>
                ))}
            </StyledChatSuggestions>
        );
    }
);

ChatSuggestions.displayName = 'NSChatSuggestions';

export default configureChatSuggestions(ChatSuggestions);
