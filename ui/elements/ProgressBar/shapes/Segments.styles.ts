import { css, keyframes, styled } from 'styled-components';

import {
    forcedFill,
    media,
    pulse,
    radius,
    SURFACES,
} from '../../../foundations';
import { PROGRESS_BAR_COLOR_MAPPING } from '../constants';
import { ProgressBarColor } from '../types';
import { glow } from './Bar.styles';

const hop = keyframes`
    40% { transform: translateY(calc(-1 * var(--motion-distance-4px, 4px))); }
`;

const load = keyframes`
    from { transform: scaleX(0); }
`;

export const StyledSegments = styled.div<{
    $height: number;
    $gap: number;
    $color: ProgressBarColor;
}>`
    --progress-color: ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]};

    display: flex;
    gap: ${({ $gap }) => $gap}px;
    height: ${({ $height }) => $height}px;
`;

export const StyledSegment = styled.span<{
    $isNew: boolean;
    $isIndeterminate: boolean;
}>`
    position: relative;
    flex: 1;
    overflow: hidden;
    border-radius: ${radius(3)};
    background: ${SURFACES.track};

    &:first-child {
        border-top-left-radius: ${radius(6)};
        border-bottom-left-radius: ${radius(6)};
    }

    &:last-child {
        border-top-right-radius: ${radius(6)};
        border-bottom-right-radius: ${radius(6)};
    }

    ${({ $isNew }) =>
        $isNew &&
        css`
            animation: ${hop} var(--motion-listitem-enter, 400ms ease-out);
        `}

    ${({ $isIndeterminate }) =>
        $isIndeterminate &&
        css`
            background: var(--progress-color);
            opacity: 0.2;
            animation: ${pulse} var(--motion-pulse, 1600ms ease-in-out) infinite;
        `}

    ${media.reducedMotion} {
        animation-duration: var(--motion-duration-3200ms, 3200ms);
        animation-iteration-count: ${({ $isIndeterminate }) =>
        $isIndeterminate ? 'infinite' : 0};
        animation-delay: 0ms;
    }
`;

export const StyledSegmentFill = styled.span<{
    $shouldAnimateOnMount: boolean;
}>`
    position: absolute;
    inset: 0;
    background: linear-gradient(rgba(255, 255, 255, 0.24), transparent),
        var(--progress-color);
    ${glow}
    transform-origin: left;
    transition: transform var(--motion-duration-200ms, 200ms) linear;

    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${load} var(--motion-duration-200ms, 200ms) linear
                backwards;
        `}

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }

    ${forcedFill()}
`;
