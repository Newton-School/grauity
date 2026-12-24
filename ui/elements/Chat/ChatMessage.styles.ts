import { css, keyframes, styled } from 'styled-components';

import {
    cascadeIn,
    comfortableTarget,
    COMPONENT_COLORS,
    ComponentColor,
    media,
    pulse,
    radius,
    SURFACES,
} from '../../foundations';
import { ChatMessageSender } from './types';

const secondaryColor = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledActions = styled.div<{ $hasHover: boolean }>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-2px, 2px);
    margin-left: calc(-1 * var(--spacing-8px, 8px));

    ${({ $hasHover }) =>
        $hasHover &&
        css`
            transition: opacity var(--motion-control-press, 150ms ease-out);

            ${media.hover} {
                opacity: 0;
            }
        `}
`;

export const StyledChatMessage = styled.article<{ $sender: ChatMessageSender }>`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);

    ${({ $sender }) => $sender === 'user' && 'flex-direction: row-reverse;'}

    ${({ $sender }) =>
        $sender === 'system' &&
        css`
            align-items: center;

            &::before,
            &::after {
                content: '';
                flex: 1;
                height: 1px;
                background: ${SURFACES.line};
            }
        `}

    &:hover ${StyledActions}, &:focus-within ${StyledActions} {
        opacity: 1;
    }
`;

export const StyledAvatar = styled.div`
    flex: 0 0 auto;
`;

const launch = keyframes`
    from {
        opacity: 0;
        transform: translateY(calc(2.5 * var(--motion-distance-16px, 16px)))
            scale(0.86, 1.12);
    }
    40% { opacity: 1; }
`;

export const StyledBody = styled.div<{
    $sender: ChatMessageSender;
    $isNew: boolean;
}>`
    ${({ $isNew, $sender }) =>
        $isNew &&
        ($sender === 'user'
            ? css`
                  transform-origin: bottom right;
                  animation: ${launch}
                      var(--motion-listitem-enter, 400ms ease-out);
              `
            : css`
                  animation: ${cascadeIn}
                      var(--motion-listitem-enter, 400ms ease-out);
              `)}

    ${media.reducedMotion} {
        animation: none;
    }

    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    min-width: 0;

    ${({ $sender }) => $sender === 'assistant' && 'flex: 1 1 auto;'}

    ${({ $sender }) =>
        $sender === 'user' &&
        css`
            align-items: flex-end;
            max-width: 80%;

            ${StyledActions} {
                margin-right: calc(-1 * var(--spacing-6px, 6px));
                margin-left: 0;
            }
        `}
`;

export const StyledMessageHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 var(--spacing-8px, 8px);
    margin-bottom: calc(-1 * var(--spacing-2px, 2px));
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
`;

export const StyledMessageName = styled.span`
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
`;

export const StyledContent = styled.div<{
    $sender: ChatMessageSender;
    $isBubble: boolean;
    $color: ComponentColor;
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

    ${({ $isPlainText }) => $isPlainText && 'white-space: pre-wrap;'}

    ${({ $isBubble, $color, $sender }) =>
        $isBubble &&
        css`
            width: fit-content;
            padding: var(--spacing-8px, 8px) var(--spacing-16px, 16px);
            border-radius: ${$sender === 'user'
        ? `${radius(16)} ${radius(16)} ${radius(4)} ${radius(16)}`
        : `${radius(16)} ${radius(16)} ${radius(16)} ${radius(4)}`};
            background: ${$color === 'neutral'
        ? SURFACES.track
        : COMPONENT_COLORS[$color].subtle};
            background: ${$color === 'neutral'
        ? SURFACES.track
        : COMPONENT_COLORS[$color].wash};
        `}

    ${({ $sender }) =>
        $sender === 'system' &&
        css`
            color: ${secondaryColor};
            font-size: var(--font-size-12px, 12px);
            font-weight: var(--font-weight-500, 500);
            line-height: 18px;
            text-align: center;
        `}
`;

export const StyledCaret = styled.span`
    display: inline-block;
    width: 10px;
    height: 10px;
    margin-left: var(--spacing-6px, 6px);
    border-radius: 50%;
    background: ${COMPONENT_COLORS.brand.solid};
    box-shadow: 0 0 0 4px
        color-mix(in srgb, ${COMPONENT_COLORS.brand.solid} 18%, transparent);
    animation: ${pulse} var(--motion-pulse, 1600ms ease-in-out) infinite;

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledError = styled.div`
    display: flex;
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px) var(--spacing-8px, 8px);
    padding: var(--spacing-6px, 6px) var(--spacing-12px, 12px);
    border-radius: var(--corner-radius-12px, 12px);
    background: ${COMPONENT_COLORS.error.subtle};
    background: ${COMPONENT_COLORS.error.wash};
    color: ${COMPONENT_COLORS.error.strongText};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: 20px;

    button {
        ${comfortableTarget}
        color: inherit;
    }
`;

export const StyledAttachments = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
`;
