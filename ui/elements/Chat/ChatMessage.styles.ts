import { css, styled } from 'styled-components';

import { media, pulse } from '../../foundations';
import { ChatMessageSender } from './types';

export const StyledChatMessage = styled.article<{ $sender: ChatMessageSender }>`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);

    ${({ $sender }) =>
        $sender === 'user' &&
        css`
            flex-direction: row-reverse;
        `}

    ${({ $sender }) =>
        $sender === 'system' &&
        css`
            justify-content: center;
        `}
`;

export const StyledAvatar = styled.div`
    flex: 0 0 auto;
`;

export const StyledBody = styled.div<{ $sender: ChatMessageSender }>`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    min-width: 0;

    ${({ $sender }) =>
        $sender === 'assistant' &&
        css`
            flex: 1 1 auto;
        `}

    ${({ $sender }) =>
        $sender === 'user' &&
        css`
            align-items: flex-end;
            max-width: 80%;
        `}
`;

export const StyledContent = styled.div<{
    $sender: ChatMessageSender;
    $isPlainText: boolean;
}>`
    max-width: 100%;
    box-sizing: border-box;
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-26px, 26px);
    overflow-wrap: anywhere;

    pre {
        overflow-x: auto;
    }

    &:empty {
        display: none;
    }

    ${({ $isPlainText }) =>
        $isPlainText &&
        css`
            white-space: pre-wrap;
        `}

    ${({ $sender }) =>
        $sender === 'user' &&
        css`
            padding: var(--spacing-8px, 8px) var(--spacing-16px, 16px);
            border-radius: var(--corner-radius-16px, 16px);
            background: var(--bg-subtle-tertiary-default, #edeff3);
        `}

    ${({ $sender }) =>
        $sender === 'system' &&
        css`
            color: var(--text-emphasis-secondary-default, #5b6271);
            font-size: var(--font-size-14px, 14px);
            line-height: var(--line-height-22px, 22px);
            text-align: center;
        `}
`;

export const StyledCaret = styled.span`
    display: inline-block;
    width: 8px;
    height: 16px;
    margin-left: var(--spacing-4px, 4px);
    border-radius: var(--corner-radius-2px, 2px);
    background: var(--bg-emphasis-brand-default, #0673f9);
    vertical-align: text-bottom;
    animation: ${pulse} 1s ease-in-out infinite;

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledError = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
`;

export const StyledActions = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px);
`;
