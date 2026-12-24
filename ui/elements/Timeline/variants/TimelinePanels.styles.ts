import { css, styled } from 'styled-components';

import { media, radius, raisedSurface } from '../../../foundations';

export const PANEL_PADDING = 20;

export const resetButton = css`
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
`;

export const StyledTimelineCard = styled.div`
    ${raisedSurface}
    box-sizing: border-box;
    border-radius: ${radius(12)};
    text-align: left;
    overflow-wrap: anywhere;
`;

export const StyledTimelinePanels = styled(StyledTimelineCard)<{
    $count: number;
    $currentIndex: number;
}>`
    position: relative;
    display: grid;
    grid-template-rows: ${({ $count, $currentIndex }) =>
        Array.from({ length: $count }, (_, index) =>
            index === $currentIndex ? '1fr' : '0fr'
        ).join(' ')};
    transition: grid-template-rows var(--motion-lift, 250ms ease-out);
`;

export const StyledTimelinePanel = styled.div<{ $isActive: boolean }>`
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
    visibility: ${({ $isActive }) => ($isActive ? 'visible' : 'hidden')};
    transition: opacity var(--motion-disclosure-enter, 200ms ease),
        visibility 0s
            ${({ $isActive }) =>
        $isActive ? '0ms' : 'var(--motion-duration-200ms, 200ms)'};
`;

export const StyledTimelinePanelContent = styled.div`
    padding: ${PANEL_PADDING}px;

    ${media.upTo('mobile')} {
        padding: var(--spacing-16px, 16px);
    }
`;
