import { css, styled } from 'styled-components';

import { media, pulse, shimmer } from '../../foundations';
import {
    PROGRESS_BAR_COLOR_MAPPING,
    PROGRESS_BAR_HEIGHT_MAPPING,
} from './constants';
import { StyledProgressFillProps, StyledProgressTrackProps } from './types';

export const StyledProgressBar = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: 100%;
`;

export const StyledProgressBarHeader = styled.div`
    display: flex;
    align-items: baseline;
    gap: var(--spacing-8px, 8px);
`;

export const StyledProgressBarValue = styled.span`
    margin-left: auto;
`;

export const StyledProgressTrack = styled.div<StyledProgressTrackProps>`
    height: ${({ $size }) => PROGRESS_BAR_HEIGHT_MAPPING[$size]};
    overflow: hidden;
    border-radius: var(--corner-radius-full, 9999px);
    background: var(--bg-subtle-tertiary-default, #edeff3);
`;

export const StyledProgressFill = styled.div<StyledProgressFillProps>`
    width: 100%;
    height: 100%;
    border-radius: inherit;

    ${({ $color, $isIndeterminate }) =>
        $isIndeterminate
            ? css`
                  background: linear-gradient(
                      90deg,
                      transparent,
                      ${PROGRESS_BAR_COLOR_MAPPING[$color]},
                      transparent
                  );
                  transform: translateX(-100%);
                  animation: ${shimmer} 1.4s ease-in-out infinite;

                  ${media.reducedMotion} {
                      background: ${PROGRESS_BAR_COLOR_MAPPING[$color]};
                      transform: none;
                      animation: ${pulse} 3s ease-in-out infinite;
                  }
              `
            : css`
                  background: ${PROGRESS_BAR_COLOR_MAPPING[$color]};
                  transition: transform var(--motion-progress, 400ms ease);

                  ${media.reducedMotion} {
                      transition: none;
                  }
              `}
`;
