import React from 'react';
import { css, keyframes, styled } from 'styled-components';

import { media, SURFACES, toMotionTime } from '../../../foundations';
import { useProgressBarSlot } from '../config';
import { DEFAULT_TICKS, PROGRESS_RADIAL_MAPPING } from '../constants';
import { ProgressShapeProps } from '../types';
import { hasContent } from '../utils';
import { lineGlow, StyledRadial, StyledRadialContent } from './radial';

const SWELL_WIDTH = 2.2;
const TOTAL_DELAY = 400;
const ENTER_DELAY = 600;
const CHASE_DURATION = 1600;
const CALM_CHASE_DURATION = CHASE_DURATION * 4;

const light = keyframes`
    from { stroke: ${SURFACES.track}; }
`;

const chase = keyframes`
    0% { opacity: 1; }
    70%, 100% { opacity: 0.14; }
`;

const StyledDial = styled(StyledRadial)`
    svg {
        width: 100%;
        height: 100%;
    }
`;

const StyledTick = styled.line<{
    $isLit: boolean;
    $isIndeterminate: boolean;
    $shouldAnimateOnMount: boolean;
}>`
    stroke: ${({ $isLit }) =>
        $isLit ? 'var(--progress-color)' : SURFACES.track};
    stroke-linecap: round;
    transition: stroke var(--motion-duration-150ms, 150ms) linear,
        transform var(--motion-release, 400ms ease-out);

    ${({ $isLit }) => $isLit && lineGlow}

    ${({ $isLit, $shouldAnimateOnMount }) =>
        $isLit &&
        $shouldAnimateOnMount &&
        css`
            animation: ${light} var(--motion-duration-150ms, 150ms) linear
                backwards;
        `}

    ${({ $isIndeterminate }) =>
        $isIndeterminate &&
        css`
            stroke: var(--progress-color);
            animation: ${chase}
                calc(
                    ${CALM_CHASE_DURATION}ms - 3 *
                        var(--motion-duration-1600ms, ${CHASE_DURATION}ms)
                )
                linear infinite backwards;
        `}

    ${media.reducedMotion} {
        transition: none;
        animation-duration: ${({ $isIndeterminate }) =>
        $isIndeterminate ? `${CALM_CHASE_DURATION}ms` : '0ms'};
    }
`;

const Dial = ({
    percent,
    previousPercent,
    color,
    size,
    thickness,
    diameter: diameterProp,
    steps = DEFAULT_TICKS,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    children,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const mapping = PROGRESS_RADIAL_MAPPING.dial[size];
    const diameter = diameterProp ?? mapping.diameter;
    const scale = diameter / mapping.diameter;
    const stroke = thickness ?? mapping.stroke * scale;
    const center = diameter / 2;
    const swell = diameter * 0.045;
    const tickLength = diameter * 0.1;
    const outer = center - swell - stroke / 2;
    const count = Math.max(4, Math.round(steps));
    const head = (percent / 100) * count - 0.5;
    const previousHead = (previousPercent / 100) * count - 0.5;
    const distance = Math.max(1, Math.abs(head - previousHead));

    return (
        <StyledDial
            {...slot('ring')}
            $color={color}
            $width={diameter}
            $height={diameter}
        >
            <svg viewBox={`0 0 ${diameter} ${diameter}`} aria-hidden="true">
                {Array.from({ length: count }, (_, index) => {
                    const isLit = !isIndeterminate && index <= head;
                    const gap = Math.abs(index - Math.round(head));
                    const lift =
                        isIndeterminate || percent === 0 || percent === 100
                            ? 0
                            : swell * Math.exp(-(gap ** 2) / (2 * SWELL_WIDTH));
                    const delay = isIndeterminate
                        ? (index / count) * CHASE_DURATION - CHASE_DURATION
                        : (Math.min(distance, Math.abs(index - previousHead)) /
                              distance) *
                          TOTAL_DELAY;
                    return (
                        <g
                            key={`${index + 1}`}
                            transform={`rotate(${
                                (index * 360) / count
                            } ${center} ${center})`}
                        >
                            <StyledTick
                                {...slot('segment', {
                                    style: {
                                        transform: `translateY(${-lift}px)`,
                                        transitionDelay: isIndeterminate
                                            ? undefined
                                            : toMotionTime(delay),
                                        animationDelay: isIndeterminate
                                            ? `${delay}ms`
                                            : toMotionTime(
                                                (index / count) * ENTER_DELAY
                                            ),
                                        animationPlayState: isPaused
                                            ? 'paused'
                                            : undefined,
                                    },
                                })}
                                data-filled={isLit || undefined}
                                x1={center}
                                x2={center}
                                y1={center - outer}
                                y2={center - outer + tickLength}
                                strokeWidth={stroke}
                                $isLit={isLit}
                                $isIndeterminate={isIndeterminate}
                                $shouldAnimateOnMount={shouldAnimateOnMount}
                            />
                        </g>
                    );
                })}
            </svg>
            {hasContent(children) && (
                <StyledRadialContent
                    {...slot('ringContent')}
                    $fontSize={Math.round(mapping.fontSize * scale)}
                >
                    {children}
                </StyledRadialContent>
            )}
        </StyledDial>
    );
};

export default Dial;
