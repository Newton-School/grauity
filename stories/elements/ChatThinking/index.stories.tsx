import React from 'react';
import { NSChatThinking } from 'ui/index';

import { steps } from '../Chat/data';

export default {
    title: 'Elements/NSChatThinking',
    component: NSChatThinking,
};

export const Component = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <NSChatThinking />
        <NSChatThinking
            label="Comparing the last two months"
            elapsedSeconds={14}
            steps={steps}
            defaultOpen
        />
        <NSChatThinking
            label="Thought for 1m 5s"
            icon="sparkle"
            isActive={false}
            steps={steps.map((step) => ({ ...step, status: 'done' }))}
        />
    </div>
);
