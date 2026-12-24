import React from 'react';
import { css, keyframes, styled } from 'styled-components';

import { media, pulse, SURFACES } from '../../../foundations';
import { useProgressBarSlot } from '../config';
import {
    PROGRESS_BAR_COLOR_MAPPING,
    PROGRESS_RADIAL_MAPPING,
} from '../constants';
import { ProgressBarColor, ProgressShapeProps } from '../types';
import { hasContent } from '../utils';
import { getArc, lineGlow, StyledRadial, StyledRadialContent } from './radial';

const START = -120;
const SWEEP = 240;
const BAND_GAP = 2.4;

const drawArc = keyframes`
    from { stroke-dashoffset: 100; }
`;

const patrol = keyframes`
    from { stroke-dashoffset: 0; }
    to { stroke-dashoffset: -72; }
`;

const swing = keyframes`
    from { transform: rotate(${START}deg); }
`;

const StyledGauge = styled(StyledRadial)`
    overflow: hidden;

    svg {
        width: 100%;
    }
`;

const StyledGaugeTrack = styled.path`
    stroke: ${SURFACES.track};
    stroke-linecap: round;
`;

const StyledGaugeValue = styled.path<{
    $shouldAnimateOnMount: boolean;
    $isIndeterminate: boolean;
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
            animation: ${drawArc} var(--motion-chart-enter, 600ms ease);
        `}

    ${({ $isIndeterminate, $isPaused }) =>
        $isIndeterminate &&
        css`
            animation: ${patrol} var(--motion-pulse, 1600ms ease-in-out)
                infinite alternate;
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

const StyledGaugeBand = styled.path<{
    $color: ProgressBarColor;
    $isActive: boolean;
}>`
    stroke: ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]};
    opacity: ${({ $isActive }) => ($isActive ? 1 : 0.36)};
    transition: opacity var(--motion-progress, 400ms ease);
`;

const StyledNeedle = styled.g<{ $shouldAnimateOnMount: boolean }>`
    transform-origin: var(--gauge-center) var(--gauge-center);
    fill: var(--text-emphasis-primary-default, #16191d);
    stroke: var(--text-emphasis-primary-default, #16191d);
    stroke-width: 2;
    stroke-linejoin: round;
    transition: transform var(--motion-progress, 400ms ease);

    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${swing} var(--motion-chart-enter, 600ms ease);
        `}

    ${media.reducedMotion} {
        transition: none;
        animation: none;
    }
`;

const StyledGoalTick = styled.line`
    stroke: var(--text-emphasis-secondary-default, #5b6271);
    stroke-linecap: round;
`;

const toAngle = (percent: number) => START + (percent / 100) * SWEEP;

const Gauge = ({
    percent,
    color,
    size,
    thickness,
    diameter: diameterProp,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    thresholds,
    goalPercent,
    children,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const mapping = PROGRESS_RADIAL_MAPPING.gauge[size];
    const diameter = diameterProp ?? mapping.diameter;
    const scale = diameter / mapping.diameter;
    const stroke = thickness ?? Math.round(mapping.stroke * scale);
    const center = diameter / 2;
    const bandWidth = Math.max(2, stroke * 0.24);
    const hasBands = thresholds?.length > 0;
    const inset = hasBands ? bandWidth + 4 : 0;
    const radius = center - stroke / 2 - inset;
    const height = Math.ceil(diameter * 0.79);
    const arc = getArc(center, radius, START, START + SWEEP);
    const needleTop = center - radius + stroke / 2 + 6;
    const needleSize = Math.max(6, stroke * 0.8);

    return (
        <StyledGauge
            {...slot('ring')}
            $color={color}
            $width={diameter}
            $height={height}
        >
            <svg
                viewBox={`0 0 ${diameter} ${diameter}`}
                height={diameter}
                aria-hidden="true"
                style={
                    { '--gauge-center': `${center}px` } as React.CSSProperties
                }
            >
                {hasBands &&
                    thresholds.map((band) => (
                        <StyledGaugeBand
                            key={band.start}
                            d={getArc(
                                center,
                                center - bandWidth / 2,
                                toAngle(band.start) +
                                    (band.start > 0 ? BAND_GAP / 2 : 0),
                                toAngle(band.end) -
                                    (band.end < 100 ? BAND_GAP / 2 : 0)
                            )}
                            strokeWidth={bandWidth}
                            $color={band.color}
                            $isActive={
                                percent >= band.start &&
                                (percent < band.end || band.end === 100)
                            }
                        />
                    ))}
                <StyledGaugeTrack
                    {...slot('ringTrack')}
                    d={arc}
                    strokeWidth={stroke}
                />
                {(percent > 0 || isIndeterminate) && (
                    <StyledGaugeValue
                        {...slot('ringValue')}
                        d={arc}
                        pathLength={100}
                        strokeWidth={stroke}
                        strokeDasharray={isIndeterminate ? '28 200' : '100 200'}
                        strokeDashoffset={isIndeterminate ? 0 : 100 - percent}
                        $shouldAnimateOnMount={shouldAnimateOnMount}
                        $isIndeterminate={isIndeterminate}
                        $isPaused={isPaused}
                    />
                )}
                {goalPercent !== undefined && (
                    <StyledGoalTick
                        {...slot('goal')}
                        x1={center}
                        x2={center}
                        y1={center - radius - stroke / 2}
                        y2={center - radius + stroke / 2}
                        strokeWidth={2}
                        transform={`rotate(${toAngle(
                            goalPercent
                        )} ${center} ${center})`}
                    />
                )}
                {!isIndeterminate && (
                    <StyledNeedle
                        style={{ transform: `rotate(${toAngle(percent)}deg)` }}
                        $shouldAnimateOnMount={shouldAnimateOnMount}
                    >
                        <path
                            d={`M${center},${needleTop} l${needleSize * 0.34},${
                                needleSize * 1.05
                            } h${-needleSize * 0.68} Z`}
                        />
                    </StyledNeedle>
                )}
            </svg>
            {hasContent(children) && (
                <StyledRadialContent
                    {...slot('ringContent')}
                    $fontSize={Math.round(mapping.fontSize * scale)}
                    style={{ top: diameter * 0.2 }}
                >
                    {children}
                </StyledRadialContent>
            )}
        </StyledGauge>
    );
};

export default Gauge;
