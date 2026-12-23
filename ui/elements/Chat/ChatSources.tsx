import React, { forwardRef } from 'react';

import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledChatSources,
    StyledSource,
    StyledSourceLink,
    StyledSourceList,
    StyledSourceMeta,
    StyledSourceNumber,
    StyledSourceText,
} from './ChatSources.styles';
import { ChatSourcesProps } from './types';
import { getHostName, getSafeUrl } from './utils';

const ChatSources = forwardRef<HTMLElement, ChatSourcesProps>((props, ref) => {
    const { sources, title = 'Sources', onSourceClick, ...rest } = props;

    if (!sources?.length) {
        return null;
    }

    return (
        <StyledChatSources aria-label={title} {...rest} ref={ref}>
            <Typography variant="paragraph-sb-p3" as="p">
                {title}
            </Typography>
            <StyledSourceList>
                {sources.map((source, index) => {
                    const hostName = getHostName(source.url);
                    return (
                        <StyledSource key={source.id ?? index}>
                            <StyledSourceNumber aria-hidden="true">
                                {index + 1}
                            </StyledSourceNumber>
                            <StyledSourceText>
                                {getSafeUrl(source.url) ? (
                                    <StyledSourceLink
                                        href={source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            onSourceClick?.(source, index)
                                        }
                                    >
                                        {source.title}
                                        <VisuallyHidden>
                                            {' (opens in a new tab)'}
                                        </VisuallyHidden>
                                    </StyledSourceLink>
                                ) : (
                                    <span>{source.title}</span>
                                )}
                                {hostName && (
                                    <StyledSourceMeta>
                                        {hostName}
                                    </StyledSourceMeta>
                                )}
                                {source.description && (
                                    <StyledSourceMeta>
                                        {source.description}
                                    </StyledSourceMeta>
                                )}
                            </StyledSourceText>
                        </StyledSource>
                    );
                })}
            </StyledSourceList>
        </StyledChatSources>
    );
});

ChatSources.displayName = 'ChatSources';

export default ChatSources;
