import React from 'react';
import { NSChatSuggestions } from 'ui/index';

import { suggestions } from '../Chat/data';

export default {
    title: 'Elements/NSChatSuggestions',
    component: NSChatSuggestions,
};

export const Component = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <NSChatSuggestions suggestions={suggestions} onSelect={() => {}} />
        <NSChatSuggestions
            suggestions={suggestions}
            onSelect={() => {}}
            isDisabled
        />
        <NSChatSuggestions
            layout="stack"
            suggestions={suggestions.map((suggestion) => ({
                ...suggestion,
                description: 'Uses the orders report',
            }))}
            onSelect={() => {}}
        />
    </div>
);
