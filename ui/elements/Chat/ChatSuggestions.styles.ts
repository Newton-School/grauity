import { styled } from 'styled-components';

import Button from '../Button';

export const StyledChatSuggestions = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledSuggestionButton = styled(Button)`
    width: auto;
    max-width: 100%;
    height: auto;
    border-radius: var(--corner-radius-16px, 16px);
    white-space: normal;
    text-align: left;
    overflow-wrap: anywhere;
    --line-height: var(--line-height-20px, 20px);
`;
