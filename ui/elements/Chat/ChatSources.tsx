import React, { forwardRef } from 'react';

import { IconSlot } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledChatSources,
    StyledSource,
    StyledSourceLink,
    StyledSourceList,
    StyledSourceMark,
    StyledSourceMeta,
    StyledSourcesTitle,
    StyledSourceText,
} from './ChatSources.styles';
import { configureChatSources, useChatSourcesSlot } from './config';
import { ChatSourcesProps } from './types';
import { getHostName, getSafeUrl } from './utils';

const ChatSources = forwardRef<HTMLElement, ChatSourcesProps>((props, ref) => {
    const {
        sources,
        title = 'Sources',
        layout = 'cards',
        newTabLabel = 'opens in a new tab',
        renderSource,
        onSourceClick,
        ...rest
    } = props;
    const slot = useChatSourcesSlot();

    if (!sources?.length) {
        return null;
    }

    return (
        <StyledChatSources
            {...slot('root')}
            aria-label={title}
            {...rest}
            ref={ref}
        >
            {title && (
                <StyledSourcesTitle {...slot('title')}>
                    {title}
                </StyledSourcesTitle>
            )}
            <StyledSourceList {...slot('list')} role="list" $layout={layout}>
                {sources.map((source, index) => {
                    const hostName = getHostName(source.url);
                    if (renderSource) {
                        return (
                            <li key={source.id ?? index}>
                                {renderSource(source, index)}
                            </li>
                        );
                    }
                    return (
                        <StyledSource
                            {...slot('source')}
                            key={source.id ?? index}
                        >
                            <StyledSourceMark
                                {...slot('mark')}
                                aria-hidden="true"
                            >
                                {source.icon ? (
                                    <IconSlot
                                        icon={source.icon}
                                        size="16"
                                        color="currentColor"
                                    />
                                ) : (
                                    index + 1
                                )}
                            </StyledSourceMark>
                            <StyledSourceText {...slot('text')}>
                                {getSafeUrl(source.url) ? (
                                    <StyledSourceLink
                                        {...slot('link')}
                                        href={source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            onSourceClick?.(source, index)
                                        }
                                    >
                                        {source.title}
                                        <VisuallyHidden>
                                            {` (${newTabLabel})`}
                                        </VisuallyHidden>
                                    </StyledSourceLink>
                                ) : (
                                    <span>{source.title}</span>
                                )}
                                {hostName && (
                                    <StyledSourceMeta {...slot('meta')}>
                                        {hostName}
                                    </StyledSourceMeta>
                                )}
                                {source.description && (
                                    <StyledSourceMeta {...slot('meta')}>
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

ChatSources.displayName = 'NSChatSources';

export default configureChatSources(ChatSources);
