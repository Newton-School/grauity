import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    ELEVATIONS,
    SURFACES,
} from '../../foundations';

interface StyledIconTileProps {
    $color: ComponentColor;
    $isLarge: boolean;
}

const largeTile = css<StyledIconTileProps>`
    width: 64px;
    height: 64px;
    border-radius: var(--corner-radius-16px, 16px);
    background: ${SURFACES.raised};
    font-size: var(--font-size-28px, 28px);
    box-shadow: inset 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift};
`;

const smallTile = css<StyledIconTileProps>`
    width: 40px;
    height: 40px;
    border-radius: var(--corner-radius-8px, 8px);
    background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.24),
            transparent 64%
        ),
        ${({ $color }) => COMPONENT_COLORS[$color].subtle};
    font-size: var(--font-size-20px, 20px);
    box-shadow: inset 0 0 0 1px
            color-mix(
                in srgb,
                ${({ $color }) => COMPONENT_COLORS[$color].text} 14%,
                transparent
            ),
        inset 0 1px 0 rgba(255, 255, 255, 0.16);
`;

export const StyledIconTile = styled.span<StyledIconTileProps>`
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
    ${({ $isLarge }) => ($isLarge ? largeTile : smallTile)}
`;

export const StyledIconTileFill = styled.i`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    opacity: 0.2;
    pointer-events: none;
`;
