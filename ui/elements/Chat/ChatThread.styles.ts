import { styled } from 'styled-components';

import { fadeInUp } from '../../foundations';
import Button from '../Button';

export const StyledChatThread = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledViewport = styled.div.attrs({ tabIndex: 0 })`
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
        outline-offset: -3px;
    }
`;

export const StyledMessages = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-24px, 24px);
    padding: var(--spacing-16px, 16px);
`;

export const StyledJumpToLatest = styled.div`
    position: absolute;
    bottom: var(--spacing-12px, 12px);
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    pointer-events: none;
    animation: ${fadeInUp} var(--motion-popover-enter, 150ms ease);
`;

export const StyledJumpButton = styled(Button)`
    pointer-events: auto;
    border-radius: var(--corner-radius-full, 9999px);
    box-shadow: var(--elevation-popover, 0px 0px 24px 0px rgba(0, 0, 0, 0.12));
`;
