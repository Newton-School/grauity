import React, { forwardRef } from 'react';

import {
    StyledChatSuggestions,
    StyledSuggestionButton,
} from './ChatSuggestions.styles';
import { ChatSuggestionsProps } from './types';

const ChatSuggestions = forwardRef<HTMLUListElement, ChatSuggestionsProps>(
    (props, ref) => {
        const {
            suggestions,
            onSelect,
            isDisabled = false,
            ariaLabel = 'Suggestions',
            ...rest
        } = props;

        if (!suggestions?.length) {
            return null;
        }

        return (
            <StyledChatSuggestions {...rest} ref={ref} aria-label={ariaLabel}>
                {suggestions.map((suggestion, index) => (
                    <li key={suggestion.id ?? index}>
                        <StyledSuggestionButton
                            variant="secondary"
                            color="neutral"
                            size="small"
                            icon={suggestion.icon}
                            iconSize="16"
                            disabled={isDisabled}
                            onClick={() => onSelect(suggestion, index)}
                        >
                            {suggestion.label}
                        </StyledSuggestionButton>
                    </li>
                ))}
            </StyledChatSuggestions>
        );
    }
);

ChatSuggestions.displayName = 'ChatSuggestions';

export default ChatSuggestions;
