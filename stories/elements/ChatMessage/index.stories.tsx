import React from 'react';
import { NSAvatar, NSChatMessage } from 'ui/index';

import { answerActions } from '../Chat/actions';
import { ANSWER } from '../Chat/data';

export default {
    title: 'Elements/NSChatMessage',
    component: NSChatMessage,
};

export const States = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        <NSChatMessage sender="system">Today, 10:24</NSChatMessage>
        <NSChatMessage sender="user">
            How did orders change last month?
        </NSChatMessage>
        <NSChatMessage sender="assistant" isStreaming>
            Orders grew by 12% last month. Most of the growth came from
        </NSChatMessage>
        <NSChatMessage sender="assistant" actions={answerActions}>
            {ANSWER}
        </NSChatMessage>
        <NSChatMessage
            sender="user"
            errorMessage="Not sent. Check your connection."
            onRetry={() => {}}
        >
            Show this as a chart
        </NSChatMessage>
        <NSChatMessage
            sender="assistant"
            errorMessage="The answer stopped before the end."
            onRetry={() => {}}
        >
            Orders grew by
        </NSChatMessage>
    </div>
);

export const TeamChat = () => (
    <div style={{ display: 'grid', gap: 20, maxWidth: 640 }}>
        <NSChatMessage sender="system">Today</NSChatMessage>
        <NSChatMessage
            sender="assistant"
            ariaLabel="Omar Haddad"
            avatar={
                <NSAvatar name="Omar Haddad" size="small" status="online" />
            }
            name="Omar Haddad"
            timestamp="10:24 AM"
            variant="bubble"
        >
            The new pricing page is ready. Can you check it?
        </NSChatMessage>
        <NSChatMessage sender="user" timestamp="10:31 AM">
            Looks great. Please publish it.
        </NSChatMessage>
        <NSChatMessage sender="user" color="success">
            One more thing: thank you!
        </NSChatMessage>
    </div>
);
