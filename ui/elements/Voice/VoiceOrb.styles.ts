import { styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    solidSurface,
} from '../../foundations';

export const StyledVoiceOrb = styled.div<{
    $size: number;
    $color: ComponentColor;
}>`
    --voice-level: 0;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
`;

export const StyledOrbHalo = styled.span<{ $color: ComponentColor }>`
    position: absolute;
    inset: 4%;
    border-radius: 50%;
    background: radial-gradient(
        closest-side,
        color-mix(
            in srgb,
            ${({ $color }) => COMPONENT_COLORS[$color].solid} 34%,
            transparent
        ),
        transparent
    );
    opacity: calc(0.35 + var(--voice-level) * 0.65);
    transform: scale(calc(0.9 + var(--voice-level) * 0.35));

    ${media.forcedColors} {
        display: none;
    }
`;

export const StyledOrbRing = styled.svg`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;

    path {
        fill: none;
        stroke: currentColor;
        stroke-linecap: round;
    }

    ${media.forcedColors} {
        color: Highlight;
    }
`;

export const StyledOrbCore = styled.span<{ $color: ComponentColor }>`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44%;
    height: 44%;
    border-radius: 50%;
    ${({ $color }) => solidSurface(COMPONENT_COLORS[$color].solid)}
    background: radial-gradient(
            circle at 32% 24%,
            rgba(255, 255, 255, 0.46),
            transparent 46%
        ),
        radial-gradient(
            circle at 68% 88%,
            rgba(0, 0, 0, 0.26),
            transparent 60%
        ),
        ${({ $color }) => COMPONENT_COLORS[$color].solid};
    transform: scale(calc(1 + var(--voice-level) * 0.12));
`;
