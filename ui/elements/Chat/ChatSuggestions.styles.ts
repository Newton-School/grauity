import { css, styled } from 'styled-components';

import {
    focusRing,
    liftOnHover,
    radius,
    raisedSurface,
} from '../../foundations';

export const StyledChatSuggestions = styled.ul<{ $layout: 'wrap' | 'stack' }>`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    list-style: none;
    font-family: var(--font-family, 'Mona Sans', sans-serif);

    & > li {
        max-width: 100%;
        margin: 0;
    }

    ${({ $layout }) =>
        $layout === 'stack' &&
        css`
            flex-direction: column;
            flex-wrap: nowrap;

            & > li > button {
                width: 100%;
                border-radius: var(--corner-radius-12px, 12px);
            }
        `}
`;

export const StyledSuggestionButton = styled.button`
    ${raisedSurface}
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    max-width: 100%;
    min-height: 36px;
    margin: 0;
    padding: var(--spacing-6px, 6px) var(--spacing-16px, 16px);
    border-radius: ${radius(8)};
    color: var(--text-emphasis-primary-default, #16191d);
    font: inherit;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: 20px;
    text-align: left;
    overflow-wrap: anywhere;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;

    &:not(:disabled) {
        ${liftOnHover}
    }

    &:focus-visible {
        ${focusRing}
    }

    &:disabled {
        box-shadow: none;
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
    }

    & > i {
        flex: none;
        color: var(--text-emphasis-brand-default, #0673f9);
    }

    &:disabled > i {
        color: inherit;
    }
`;

export const StyledSuggestionText = styled.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`;

export const StyledSuggestionDescription = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
`;
