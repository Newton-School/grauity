import React, { useRef } from 'react';
import { css, keyframes, styled } from 'styled-components';

import { media, SURFACES } from '../../../foundations';
import { useProgressBarSlot } from '../config';
import { PROGRESS_RADIAL_MAPPING } from '../constants';
import { ProgressShapeProps } from '../types';
import { hasContent } from '../utils';
import { StyledRadial, StyledRadialContent } from './radial';

const getWaveMask = (length: number, wave: number, height: number) => {
    const middle = wave / 2 + 2;
    const swell = wave * 0.9;
    const path = `M0 ${middle}Q${length / 4} ${middle - swell} ${
        length / 2
    } ${middle}T${length} ${middle}V${height}H0Z`;
    return `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${length}" height="${
            height + 2
        }"><path d="${path}"/></svg>`
    )}")`;
};

const slosh = (name: string) => keyframes`
    from { --${name}: 0; mask-position: calc(var(--liquid-length) * var(--liquid-start)) 0; }
    to { mask-position: calc(var(--liquid-length) * (var(--liquid-start) + var(--liquid-turns))) 0; }
`;

const SLOSHES = [slosh('liquid-a'), slosh('liquid-b')];

const rise = keyframes`
    from { transform: translateY(100%); }
`;

const sink = keyframes`
    from { transform: translateY(-100%); }
`;

const StyledVessel = styled(StyledRadial)`
    border-radius: 50%;
    background: color-mix(in srgb, var(--progress-color) 12%, transparent);
    box-shadow: inset 0 0 0 1px ${SURFACES.line},
        0px 0px var(--solid-glow, 0px)
            color-mix(
                in srgb,
                var(--progress-color) var(--solid-glow-strength, 0%),
                transparent
            );
    isolation: isolate;
`;

const StyledBowl = styled.div<{ $inset: number }>`
    position: absolute;
    inset: ${({ $inset }) => $inset}px;
    overflow: hidden;
    border-radius: 50%;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: radial-gradient(
            circle at 30% 22%,
            rgba(255, 255, 255, 0.44),
            transparent 42%
        );
        box-shadow: inset 0 -6px 14px -6px rgba(0, 0, 0, 0.28),
            inset 0 1px 1px rgba(255, 255, 255, 0.4);
        pointer-events: none;
    }
`;

const StyledLevel = styled.div<{
    $isBack: boolean;
    $turn: number;
    $shouldAnimateOnMount: boolean;
    $isEndless: boolean;
}>`
    --liquid-turns: ${({ $isBack }) => ($isBack ? -3 : 4)};
    --liquid-start: ${({ $isBack }) => ($isBack ? 0.5 : 0)};

    position: absolute;
    inset: calc(var(--liquid-wave) * -0.5 - 2px) 0 0;
    background: linear-gradient(
            rgba(255, 255, 255, 0.22),
            transparent 60%,
            rgba(0, 0, 0, 0.12)
        ),
        var(--progress-color);
    opacity: ${({ $isBack }) => ($isBack ? 0.4 : 1)};
    mask-image: var(--liquid-mask);
    mask-repeat: repeat-x;
    mask-position: calc(var(--liquid-length) * var(--liquid-start)) 0;
    transition: transform var(--motion-duration-800ms, 800ms)
        var(--motion-spring-gentle, ease-out);

    ${({ $turn, $shouldAnimateOnMount, $isEndless }) =>
        $isEndless
            ? css`
                  animation: ${SLOSHES[0]} var(--motion-duration-3200ms, 3200ms)
                      linear infinite;
              `
            : css`
                  animation: ${SLOSHES[$turn % 2]}
                          var(--motion-duration-3200ms, 3200ms)
                          var(--motion-ease-enter, ease-out),
                      ${$shouldAnimateOnMount ? rise : 'none'}
                          var(--motion-duration-800ms, 800ms)
                          var(--motion-spring-gentle, ease-out);
              `}

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }
`;

const StyledLevelContent = styled(StyledRadialContent)<{
    $shouldAnimateOnMount: boolean;
}>`
    color: var(--text-emphasis-white-default, #ffffff);
    transition: transform var(--motion-duration-800ms, 800ms)
        var(--motion-spring-gentle, ease-out);

    ${({ $shouldAnimateOnMount }) =>
        $shouldAnimateOnMount &&
        css`
            animation: ${sink} var(--motion-duration-800ms, 800ms)
                var(--motion-spring-gentle, ease-out);
        `}

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }
`;

const Liquid = ({
    percent,
    color,
    size,
    thickness,
    diameter: diameterProp,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    children,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const mapping = PROGRESS_RADIAL_MAPPING.liquid[size];
    const diameter = diameterProp ?? mapping.diameter;
    const scale = diameter / mapping.diameter;
    const inset = thickness ?? Math.round(mapping.stroke * scale);
    const bowl = diameter - inset * 2;
    const fontSize = Math.round(mapping.fontSize * scale);
    const wave = Math.max(4, Math.round(bowl * 0.05) * 2);
    const length = Math.round(bowl * 0.9);

    const turn = useRef({ percent, count: 0 });
    if (turn.current.percent !== percent) {
        turn.current = { percent, count: turn.current.count + 1 };
    }

    const level = isIndeterminate ? 50 : percent;
    const isEdge = level <= 0 || level >= 100;
    const edgeShift = level >= 100 ? -wave : wave;
    const offset = `${
        (bowl * (100 - level)) / 100 + (isEdge ? edgeShift : 0)
    }px`;
    const levelProps = {
        $turn: turn.current.count,
        $shouldAnimateOnMount: shouldAnimateOnMount,
        $isEndless: isIndeterminate && !isPaused,
        style: { transform: `translateY(${offset})` },
    };

    return (
        <StyledVessel
            {...slot('ring')}
            $color={color}
            $width={diameter}
            $height={diameter}
        >
            {hasContent(children) && (
                <StyledRadialContent
                    {...slot('ringContent')}
                    $fontSize={fontSize}
                >
                    {children}
                </StyledRadialContent>
            )}
            <StyledBowl
                {...slot('ringTrack', {
                    style: {
                        '--liquid-wave': `${wave}px`,
                        '--liquid-length': `${length}px`,
                        '--liquid-mask': getWaveMask(length, wave, bowl * 2),
                    } as React.CSSProperties,
                })}
                $inset={inset}
            >
                <StyledLevel {...levelProps} $isBack aria-hidden="true" />
                <StyledLevel
                    {...levelProps}
                    {...slot('ringValue', { style: levelProps.style })}
                    $isBack={false}
                    aria-hidden="true"
                >
                    {hasContent(children) && (
                        <StyledLevelContent
                            $fontSize={fontSize}
                            $shouldAnimateOnMount={shouldAnimateOnMount}
                            style={{
                                transform: `translateY(calc(-1 * ${offset}))`,
                                inset: `${wave / 2 + 2}px 0 0`,
                            }}
                        >
                            {children}
                        </StyledLevelContent>
                    )}
                </StyledLevel>
            </StyledBowl>
        </StyledVessel>
    );
};

export default Liquid;
