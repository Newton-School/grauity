import React from 'react';
import { NSChatSources } from 'ui/index';

import { sources } from '../Chat/data';

export default {
    title: 'Elements/NSChatSources',
    component: NSChatSources,
};

export const Cards = () => (
    <div style={{ maxWidth: 640 }}>
        <NSChatSources sources={sources} />
    </div>
);

export const List = () => (
    <div style={{ maxWidth: 640 }}>
        <NSChatSources sources={sources} layout="list" title="References" />
    </div>
);
