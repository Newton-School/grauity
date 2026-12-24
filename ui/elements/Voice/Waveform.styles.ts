import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    media,
} from '../../foundations';

export const StyledWaveform = styled.div<{
    $height: number;
    $color: ComponentColor;
    $showFade: boolean;
    $isSeekable: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: ${({ $height }) => $height}px;
    border-radius: var(--corner-radius-8px, 8px);
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
    font-family: var(--font-family, 'Mona Sans');
    outline: none;
    user-select: none;

    ${({ $showFade }) =>
        $showFade &&
        css`
            mask-image: linear-gradient(90deg, transparent, #000000 28%);
        `}

    ${({ $isSeekable }) =>
        $isSeekable &&
        css`
            cursor: pointer;
            touch-action: pan-y pinch-zoom;

            &:focus-visible {
                ${focusRing}
                outline-offset: 4px;
            }
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            opacity: 0.45;
            cursor: not-allowed;
        `}

    ${media.forcedColors} {
        color: Highlight;
    }
`;

export const StyledWaveLayer = styled.div<{ $isTrack: boolean }>`
    position: absolute;
    inset: 0;
    opacity: ${({ $isTrack }) => ($isTrack ? 0.36 : 1)};
    pointer-events: none;

    svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
    }
`;

export const StyledWavePath = styled.path<{ $isFilled: boolean }>`
    fill: ${({ $isFilled }) => ($isFilled ? 'currentColor' : 'none')};
    stroke: ${({ $isFilled }) => ($isFilled ? 'none' : 'currentColor')};
    stroke-linecap: round;
`;

export const StyledWaveTime = styled.span`
    position: absolute;
    bottom: calc(100% + 4px);
    z-index: 1;
    padding: 0 var(--spacing-6px, 6px);
    border-radius: var(--corner-radius-4px, 4px);
    background: var(--bg-subtle-invert-primary-default, #0b0c0e);
    color: var(--text-emphasis-invert-primary-default, #ffffff);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    pointer-events: none;
    transform: translateX(-50%);
`;
