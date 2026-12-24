import React from 'react';
import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    pulse,
    spin,
    SURFACES,
} from '../../../foundations';
import { useProgressBarSlot } from '../config';
import { PROGRESS_RADIAL_MAPPING } from '../constants';
import { ProgressShapeProps } from '../types';
import { hasContent } from '../utils';
import { lineGlow, StyledRadial, StyledRadialContent } from './radial';

const INDETERMINATE_PERCENT = 30;
const PART_GAP = 2.5;

const drawRing = keyframes`
    from { stroke-dashoffset: var(--progress-length); }
`;

const ringBloom = keyframes`
    from { opacity: 0.6; transform: scale(1); }
    to { opacity: 0; transform: scale(1.22); }
`;

const StyledRing = styled(StyledRadial)<{ $isCelebrating: boolean }>`
    svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
    }

    ${({ $isCelebrating }) =>
        $isCelebrating &&
        css`
            &::before {
                content: '';
                position: absolute;
                inset: 0;
                border-radius: 50%;
                box-shadow: 0 0 0 3px var(--progress-color);
                opacity: 0;
                animation: ${ringBloom} var(--motion-highlight, 600ms ease-out)
                    var(--motion-duration-400ms, 400ms);
            }
        `}

    ${media.reducedMotion} {
        &::before {
            animation: none;
        }
    }
`;

const StyledRingTrack = styled.circle`
    stroke: ${SURFACES.track};
`;

const StyledRingValue = styled.circle<{
    $isIndeterminate: boolean;
    $shouldAnimateOnMount: boolean;
    $isPaused: boolean;
}>`
    stroke: var(--progress-color);
    stroke-linecap: round;
    transition: stroke-dashoffset var(--motion-progress, 400ms ease),
        stroke var(--motion-progress, 400ms ease);
    ${lineGlow}

    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${drawRing} var(--motion-chart-enter, 600ms ease);
        `}

    ${({ $isIndeterminate, $isPaused }) =>
        $isIndeterminate &&
        css`
            transform-origin: center;
            animation: ${spin} var(--motion-spin, 800ms linear) infinite;
            animation-play-state: ${$isPaused ? 'paused' : 'running'};
        `}

    ${media.reducedMotion} {
        transition: none;
        ${({ $isIndeterminate, $isPaused }) =>
        $isIndeterminate
            ? css`
                      animation: ${pulse}
                          var(--motion-breathe, 3200ms ease-in-out) infinite;
                      animation-play-state: ${$isPaused ? 'paused' : 'running'};
                  `
            : 'animation: none;'}
    }
`;

const StyledRingBuffer = styled.circle`
    stroke: color-mix(in srgb, var(--progress-color) 28%, transparent);
    stroke-linecap: round;
    transition: stroke-dashoffset var(--motion-progress, 400ms ease);
`;

const StyledRingPart = styled.circle<{
    $color: ComponentColor;
    $isDimmed: boolean;
}>`
    stroke: ${({ $color }) => COMPONENT_COLORS[$color].solid};
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.24 : 1)};
    transition: stroke-dasharray var(--motion-progress, 400ms ease),
        stroke-dashoffset var(--motion-progress, 400ms ease),
        opacity var(--motion-control-press, 150ms ease-out);
`;

const StyledRingHead = styled.g<{ $shouldAnimateOnMount: boolean }>`
    transform-origin: center;
    transition: transform var(--motion-progress, 400ms ease);

    circle {
        fill: rgba(255, 255, 255, 0.72);
    }

    ${media.reducedMotion} {
        transition: none;
    }
`;

const Ring = ({
    percent,
    color,
    size,
    thickness,
    diameter: diameterProp,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    isCelebrating,
    bufferPercent,
    parts,
    activePart,
    onPartHover,
    children,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const mapping = PROGRESS_RADIAL_MAPPING.ring[size];
    const diameter = diameterProp ?? mapping.diameter;
    const stroke =
        thickness ?? Math.round((mapping.stroke * diameter) / mapping.diameter);
    const circle = {
        cx: diameter / 2,
        cy: diameter / 2,
        r: (diameter - stroke) / 2,
        strokeWidth: stroke,
    };
    const length = 2 * Math.PI * circle.r;
    const shown = isIndeterminate ? INDETERMINATE_PERCENT : percent;
    const getOffset = (value: number) => length * (1 - value / 100);

    return (
        <StyledRing
            {...slot('ring')}
            $color={color}
            $width={diameter}
            $height={diameter}
            $isCelebrating={isCelebrating}
        >
            <svg viewBox={`0 0 ${diameter} ${diameter}`} aria-hidden="true">
                <StyledRingTrack {...slot('ringTrack')} {...circle} />
                {bufferPercent > 0 && !isIndeterminate && !parts && (
                    <StyledRingBuffer
                        {...slot('buffer')}
                        {...circle}
                        strokeDasharray={length}
                        strokeDashoffset={getOffset(bufferPercent)}
                    />
                )}
                {parts
                    ?.filter(({ start, end }) => end > start)
                    .map((part) => (
                        <StyledRingPart
                            {...slot('part')}
                            {...circle}
                            key={part.key}
                            strokeDasharray={`${Math.max(
                                0.5,
                                ((part.end - part.start) / 100) * length -
                                    PART_GAP
                            )} ${length}`}
                            strokeDashoffset={(-part.start / 100) * length}
                            $color={part.color}
                            $isDimmed={
                                activePart != null && activePart !== part.key
                            }
                            onPointerEnter={() => onPartHover?.(part.key)}
                            onPointerLeave={() => onPartHover?.(null)}
                        />
                    ))}
                {!parts && shown > 0 && (
                    <StyledRingValue
                        {...slot('ringValue', {
                            style: {
                                '--progress-length': length,
                            } as React.CSSProperties,
                        })}
                        {...circle}
                        strokeDasharray={length}
                        strokeDashoffset={getOffset(shown)}
                        $isIndeterminate={isIndeterminate}
                        $isPaused={isPaused}
                        $shouldAnimateOnMount={shouldAnimateOnMount}
                    />
                )}
                {!parts && !isIndeterminate && shown > 0 && shown < 100 && (
                    <StyledRingHead
                        style={{ transform: `rotate(${shown * 3.6}deg)` }}
                        $shouldAnimateOnMount={shouldAnimateOnMount}
                    >
                        <circle
                            cx={circle.cx + circle.r}
                            cy={circle.cy}
                            r={stroke * 0.2}
                        />
                    </StyledRingHead>
                )}
            </svg>
            {hasContent(children) && (
                <StyledRadialContent
                    {...slot('ringContent')}
                    $fontSize={Math.round(
                        (mapping.fontSize * diameter) / mapping.diameter
                    )}
                >
                    {children}
                </StyledRadialContent>
            )}
        </StyledRing>
    );
};

export default Ring;
