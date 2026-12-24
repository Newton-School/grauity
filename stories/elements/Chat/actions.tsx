import React from 'react';
import { NSIconButton, NSIconTile } from 'ui/index';

export const assistantAvatar = (
    <NSIconTile
        icon="sparkle-filled"
        color="purple"
        size="small"
        shape="circle"
    />
);

export const answerActions = (
    <>
        <NSIconButton
            icon="copy"
            ariaLabel="Copy answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
        <NSIconButton
            icon="thumbs-up"
            ariaLabel="Good answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
        <NSIconButton
            icon="thumbs-down"
            ariaLabel="Bad answer"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="16"
        />
    </>
);
