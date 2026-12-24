import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    forcedFill,
    media,
    pulse,
    shimmer,
    SURFACES,
} from '../../../foundations';
import { PROGRESS_BAR_COLOR_MAPPING } from '../constants';
import { ProgressBarColor } from '../types';

const pour = keyframes`
    from { transform: translateX(-100%); }
`;

const sweep = keyframes`
    from { transform: translateX(-100%); }
    to { transform: translateX(100%); }
`;

const reveal = keyframes`
    from { clip-path: inset(0 100% 0 0); }
`;

const bloom = keyframes`
    0% { transform: scaleY(1); box-shadow: 0 0 0 0 var(--progress-color); }
    30% { transform: scaleY(1.6); }
    55% { transform: scaleY(0.92); }
    100% { transform: scaleY(1); box-shadow: 0 0 0 10px transparent; }
`;

export const glow = css`
    box-shadow: 0px 0px var(--solid-glow, 0px)
        color-mix(
            in srgb,
            var(--progress-color) var(--solid-glow-strength, 0%),
            transparent
        );
`;

export const StyledProgressTrack = styled.div<{
    $color: ProgressBarColor;
    $height: number;
    $isCelebrating: boolean;
}>`
    --progress-color: ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]};

    position: relative;
    height: ${({ $height }) => $height}px;
    overflow: hidden;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${SURFACES.track};
    ${glow}

    ${({ $isCelebrating }) =>
        $isCelebrating &&
        css`
            animation: ${bloom} var(--motion-highlight, 600ms ease-out)
                var(--motion-duration-400ms, 400ms);
        `}

    ${media.reducedMotion} {
        animation: none;
    }

    ${media.forcedColors} {
        outline: 1px solid CanvasText;
    }
`;

export const StyledProgressFill = styled.div<{
    $color: ProgressBarColor;
    $isIndeterminate: boolean;
    $shouldAnimateOnMount: boolean;
    $isPaused: boolean;
}>`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;

    ${({ $color, $isIndeterminate, $shouldAnimateOnMount, $isPaused }) =>
        $isIndeterminate
            ? css`
                  background: linear-gradient(
                      90deg,
                      transparent,
                      ${PROGRESS_BAR_COLOR_MAPPING[$color]},
                      transparent
                  );
                  transform: translateX(-100%);
                  animation: ${shimmer}
                      var(--motion-shimmer, 1600ms ease-in-out) infinite;
                  animation-play-state: ${$isPaused ? 'paused' : 'running'};

                  ${media.reducedMotion} {
                      background: ${PROGRESS_BAR_COLOR_MAPPING[$color]};
                      transform: none;
                      animation: ${pulse}
                          var(--motion-breathe, 3200ms ease-in-out) infinite;
                      animation-play-state: ${$isPaused ? 'paused' : 'running'};
                  }
              `
            : css`
                  background: linear-gradient(
                          rgba(255, 255, 255, 0.24),
                          transparent
                      ),
                      ${PROGRESS_BAR_COLOR_MAPPING[$color]};
                  transition: transform var(--motion-progress, 400ms ease),
                      background-color var(--motion-progress, 400ms ease);
                  ${$shouldAnimateOnMount &&
                  css`
                      animation: ${pour} var(--motion-chart-enter, 600ms ease);
                  `}

                  &::after {
                      content: '';
                      position: absolute;
                      inset: 0 0 0 auto;
                      width: 48px;
                      max-width: 60%;
                      background: linear-gradient(
                          90deg,
                          transparent,
                          rgba(255, 255, 255, 0.26)
                      );
                  }

                  ${media.reducedMotion} {
                      transition: none;
                      animation: none;
                  }
              `}

    ${forcedFill()}
`;

export const StyledProgressBuffer = styled.div<{ $color: ProgressBarColor }>`
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: color-mix(
        in srgb,
        ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]} 28%,
        transparent
    );
    transition: transform var(--motion-progress, 400ms ease);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledProgressSweep = styled.span`
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg,
        transparent 40%,
        rgba(255, 255, 255, 0.64) 92%,
        transparent
    );
    transform: translateX(-100%);
    animation: ${sweep} var(--motion-highlight, 600ms ease-out);

    ${media.reducedMotion} {
        display: none;
    }
`;

export const StyledProgressParts = styled.div<{
    $shouldAnimateOnMount: boolean;
}>`
    position: absolute;
    inset: 0;
    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${reveal} var(--motion-chart-enter, 600ms ease);
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledProgressPart = styled.span<{
    $color: ComponentColor;
    $isDimmed: boolean;
}>`
    position: absolute;
    inset: 0;
    background: linear-gradient(rgba(255, 255, 255, 0.2), transparent),
        ${({ $color }) => COMPONENT_COLORS[$color].solid};
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.28 : 1)};
    transition: clip-path var(--motion-progress, 400ms ease),
        opacity var(--motion-control-press, 150ms ease-out);

    ${media.reducedMotion} {
        transition: none;
    }
`;
