import React, { useCallback, useEffect, useRef, useState } from 'react';
import { css, styled } from 'styled-components';

import { isMotionReduced, media, pulse, SURFACES } from '../../../foundations';
import useFrameLoop from '../../Voice/useFrameLoop';
import { useProgressBarSlot } from '../config';
import {
    PROGRESS_BAR_COLOR_MAPPING,
    PROGRESS_WAVE_MAPPING,
} from '../constants';
import { ProgressBarColor, ProgressShapeProps } from '../types';

const GAP = 5;
const POINT_STEP = 3;
const SPEED = 0.036;
const STILL_TRAVEL = 0.7;

const StyledWave = styled.div<{
    $color: ProgressBarColor;
    $height: number;
    $isIndeterminate: boolean;
    $isPaused: boolean;
}>`
    --progress-color: ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]};

    height: ${({ $height }) => $height}px;

    svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
        fill: none;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    path,
    line:first-child {
        stroke: var(--progress-color);
        transition: stroke var(--motion-progress, 400ms ease);
        filter: drop-shadow(
            0 0 var(--solid-glow, 0px)
                color-mix(
                    in srgb,
                    var(--progress-color) var(--solid-glow-strength, 0%),
                    transparent
                )
        );
    }

    line:last-child {
        stroke: ${SURFACES.track};
    }

    ${({ $isIndeterminate, $isPaused }) =>
        $isIndeterminate &&
        css`
            ${media.reducedMotion} {
                path {
                    animation: ${pulse}
                        var(--motion-breathe, 3200ms ease-in-out) infinite;
                    animation-play-state: ${$isPaused ? 'paused' : 'running'};
                }
            }
        `}

    ${media.forcedColors} {
        path {
            stroke: Highlight;
        }
    }
`;

interface WaveOptions {
    start: number;
    end: number;
    middle: number;
    amplitude: number;
    wavelength: number;
    phase: number;
}

export const getWavePath = ({
    start,
    end,
    middle,
    amplitude,
    wavelength,
    phase,
}: WaveOptions) => {
    if (end - start < 0.5) {
        return `M${start},${middle} L${start + 0.01},${middle}`;
    }
    const count = Math.max(1, Math.ceil((end - start) / POINT_STEP));
    return Array.from({ length: count + 1 }, (_, index) => {
        const x = start + ((end - start) * index) / count;
        const ease = Math.min(1, (x - start) / wavelength);
        const y =
            middle +
            Math.sin((x / wavelength) * Math.PI * 2 - phase) * amplitude * ease;
        return `${index ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' ');
};

const Wave = ({
    percent,
    color,
    size,
    thickness,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    trackProps,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const { amplitude, wavelength, ...mapping } = PROGRESS_WAVE_MAPPING[size];
    const stroke = thickness ?? mapping.stroke;
    const height = amplitude * 2 + stroke;
    const middle = height / 2;

    const [initialPercent] = useState(percent);
    const rootRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const restRef = useRef<SVGLineElement>(null);
    const state = useRef({
        width: 0,
        shown: shouldAnimateOnMount ? 0 : percent,
        lift: 0,
        phase: 0,
        time: 0,
        isStill: false,
    });

    const wake = useFrameLoop(rootRef, (time) => {
        const { current } = state;
        if (!pathRef.current || !current.width) {
            return false;
        }
        const elapsed = Math.min(48, time - (current.time || time));
        const { isStill } = current;
        const isFlowing =
            !isPaused && !isStill && (isIndeterminate || percent < 100);
        const ease = isStill ? 1 : 1 - Math.exp(-elapsed / 110);

        current.time = time;
        current.phase += isFlowing ? elapsed * SPEED * 0.2 : 0;
        current.lift += ((isFlowing ? 1 : 0) - current.lift) * ease;
        current.shown += (percent - current.shown) * ease;

        const isSettled =
            Math.abs(percent - current.shown) < 0.05 && current.lift < 0.01;
        if (isSettled) {
            current.shown = percent;
            current.lift = 0;
        }

        const from = stroke / 2;
        const room = current.width - stroke;
        const travel = isStill ? STILL_TRAVEL : (current.phase * 0.09) % 1.4;
        const start = isIndeterminate
            ? from + room * Math.max(0, travel - 0.4)
            : from;
        const end = isIndeterminate
            ? from + room * Math.min(1, Math.max(0, travel))
            : from + (room * current.shown) / 100;

        pathRef.current.setAttribute(
            'd',
            getWavePath({
                start,
                end: Math.max(start, end),
                middle,
                amplitude: amplitude * current.lift,
                wavelength,
                phase: current.phase,
            })
        );
        const restStart = Math.min(
            current.width - from,
            end + stroke + GAP - from
        );
        restRef.current?.setAttribute(
            'x1',
            String(isIndeterminate ? from : restStart)
        );
        restRef.current?.setAttribute('x2', String(current.width - from));
        restRef.current?.setAttribute(
            'opacity',
            !isIndeterminate && current.shown > 99 ? '0' : '1'
        );
        return !isSettled || isFlowing;
    });

    const restart = useCallback(() => {
        state.current.time = 0;
        state.current.isStill = isMotionReduced(rootRef.current);
        wake();
    }, [wake]);

    useEffect(() => {
        const measure = () => {
            state.current.width = rootRef.current?.clientWidth ?? 0;
            restart();
        };
        measure();
        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }
        const observer = new ResizeObserver(measure);
        observer.observe(rootRef.current);
        return () => observer.disconnect();
    }, [restart]);

    useEffect(restart, [percent, isIndeterminate, isPaused, stroke, restart]);

    return (
        <StyledWave
            {...slot('track')}
            {...trackProps}
            ref={rootRef}
            $color={color}
            $height={height}
            $isIndeterminate={isIndeterminate}
            $isPaused={isPaused}
        >
            <svg aria-hidden="true" strokeWidth={stroke}>
                <path {...slot('fill')} ref={pathRef} />
                <line
                    ref={restRef}
                    x1={`${initialPercent}%`}
                    x2="100%"
                    y1={middle}
                    y2={middle}
                />
            </svg>
        </StyledWave>
    );
};

export default Wave;
