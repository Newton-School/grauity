import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { useMergedRefs } from '../../../hooks';
import { isMotionReduced } from '../../foundations';
import { clamp, formatSeconds, resamplePeaks } from './audio';
import { configureWaveform, useWaveformSlot } from './config';
import { DEFAULT_WIDTH, SEEK_STEP_SECONDS } from './constants';
import { WaveformProps } from './types';
import useAudioLevel from './useAudioLevel';
import useFrameLoop from './useFrameLoop';
import {
    StyledWaveform,
    StyledWaveLayer,
    StyledWavePath,
    StyledWaveTime,
} from './Waveform.styles';
import { getSwell, getWavePath, Mark } from './waves';

const REVEAL_STEP = 7;
const SETTLED = 0.004;
const PLAYHEAD_REACH = 26;
const POINTER_REACH = 20;
const LEVEL_FALL = 0.84;

const Waveform = forwardRef<HTMLDivElement, WaveformProps>((props, ref) => {
    const {
        peaks,
        stream,
        getLevel: getLevelProp,
        isLive = Boolean(stream || (getLevelProp && !peaks)),
        isPaused = false,
        isPlaying = false,
        progress = 0,
        getProgress,
        onSeek,
        duration,
        variant = 'bars',
        color = 'brand',
        height = 40,
        barWidth = 3,
        barGap = 2,
        sampleInterval = 70,
        sensitivity = 1,
        showFade = isLive,
        showTimeOnHover = true,
        isDisabled = false,
        formatTime = formatSeconds,
        ariaLabel,
        onKeyDown,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel,
        onPointerLeave,
        ...rest
    } = props;
    const slot = useWaveformSlot();

    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const trackPathRef = useRef<SVGPathElement>(null);
    const playedPathRef = useRef<SVGPathElement>(null);
    const playedRef = useRef<HTMLDivElement>(null);
    const width = useRef(DEFAULT_WIDTH);
    const pointerX = useRef<number | null>(null);
    const isScrubbing = useRef(false);
    const isReduced = useRef(false);
    const tape = useRef({
        levels: [] as number[],
        level: 0,
        sampledAt: 0,
        shift: 0,
    });
    const wave = useRef({ shown: [] as number[], drawnAt: 0, revealedAt: 0 });
    const marksRef = useRef<Mark[]>([]);
    const targets = useRef<{ peaks?: number[]; values: number[] }>({
        values: [],
    });
    const [hovered, setHovered] = useState<number | null>(null);
    const getLevel = useAudioLevel(stream, getLevelProp);

    const step = barWidth + barGap;
    const isSeekable = Boolean(onSeek) && !isLive;

    const paint = (marks: Mark[]) => {
        const path = getWavePath(variant, marks, height, barWidth);
        trackPathRef.current?.setAttribute('d', path);
        playedPathRef.current?.setAttribute('d', path);
    };

    const getMarks = (count: number) => {
        const { current } = marksRef;
        while (current.length < count) {
            current.push({ x: 0, level: 0 });
        }
        current.length = count;
        return current;
    };

    const drawLive = (time: number, isStill: boolean) => {
        const state = tape.current;
        const count = Math.ceil(width.current / step) + 1;
        if (!isPaused) {
            state.level = clamp(
                Math.max(getLevel() * sensitivity, state.level * LEVEL_FALL)
            );
            const passed = time - state.sampledAt;
            if (passed >= sampleInterval) {
                state.levels.unshift(state.level);
                state.levels.length = Math.min(state.levels.length, count);
                state.sampledAt = time - (passed % sampleInterval);
            }
            state.shift = isStill
                ? 1
                : clamp((time - state.sampledAt) / sampleInterval);
        }
        const marks = getMarks(count);
        for (let index = 0; index < count; index += 1) {
            const mark = marks[count - 1 - index];
            mark.x =
                width.current + barWidth / 2 - (index + state.shift) * step;
            mark.level =
                (state.levels[index] ?? 0) * (index === 0 ? state.shift : 1);
        }
        paint(marks);
        return !isPaused;
    };

    const getTargets = (count: number) => {
        const { current } = targets;
        if (current.peaks !== peaks || current.values.length !== count) {
            targets.current = {
                peaks,
                values: peaks?.length
                    ? resamplePeaks(peaks, count)
                    : Array(count).fill(0),
            };
        }
        return targets.current.values;
    };

    const drawPeaks = (time: number, isStill: boolean) => {
        const state = wave.current;
        const count = Math.max(1, Math.floor((width.current + barGap) / step));
        const goals = getTargets(count);
        const inset = (width.current + barGap - count * step) / 2;
        const position = clamp(getProgress ? getProgress() : progress);
        const playheadX = position * width.current;
        const isSwelling = isPlaying && !isStill;

        if (tape.current.levels.length) {
            state.shown = resamplePeaks(
                [...tape.current.levels].reverse(),
                count
            );
            state.revealedAt = time;
            tape.current.levels = [];
        } else if (state.shown.length !== count) {
            state.shown = state.shown.length
                ? resamplePeaks(state.shown, count)
                : Array(count).fill(0);
            state.revealedAt = state.revealedAt || time;
        }

        const passed = Math.min(64, time - (state.drawnAt || time));
        const pull = isStill ? 1 : 1 - Math.exp(-passed / 80);
        state.drawnAt = time;
        let distance = 0;

        const marks = getMarks(count);
        goals.forEach((goal, index) => {
            const x = inset + index * step + barWidth / 2;
            let target = goal;
            if (isSwelling) {
                const swell = getSwell(x - playheadX, PLAYHEAD_REACH);
                target +=
                    swell *
                    (0.06 + goal * 0.32) *
                    (0.65 + 0.35 * Math.sin(time / 110 + index * 0.9));
            }
            if (pointerX.current !== null && !isStill) {
                target +=
                    getSwell(x - pointerX.current, POINTER_REACH) *
                    (0.08 + goal * 0.24);
            }
            target = Math.min(1, target);
            const isWaiting =
                !isStill && time - state.revealedAt < index * REVEAL_STEP;
            if (!isWaiting) {
                state.shown[index] += (target - state.shown[index]) * pull;
            }
            distance = Math.max(
                distance,
                Math.abs(target - state.shown[index])
            );
            marks[index].x = x;
            marks[index].level = state.shown[index];
        });

        paint(marks);
        if (playedRef.current) {
            playedRef.current.style.clipPath = `inset(-4px ${
                (1 - position) * 100
            }% -4px -4px)`;
        }
        const isMoving = isPlaying || distance > SETTLED;
        if (!isMoving) {
            state.drawnAt = 0;
        }
        return isMoving;
    };

    const draw = (time: number) => {
        return isLive
            ? drawLive(time, isReduced.current)
            : drawPeaks(time, isReduced.current);
    };

    const wake = useFrameLoop(rootRef, draw);

    useEffect(() => {
        width.current = rootRef.current?.clientWidth || DEFAULT_WIDTH;
        isReduced.current = isMotionReduced(rootRef.current);
    }, [isLive, isPlaying]);

    useEffect(() => {
        draw(performance.now());
        wake();
    });

    useEffect(() => {
        const root = rootRef.current;
        if (typeof ResizeObserver === 'undefined' || !root) {
            return undefined;
        }
        const observer = new ResizeObserver(() => {
            width.current = root.clientWidth || DEFAULT_WIDTH;
            wake();
        });
        observer.observe(root);
        return () => observer.disconnect();
    }, [wake]);

    const getPosition = (event: React.PointerEvent<HTMLDivElement>) => {
        const { left, width: full } =
            event.currentTarget.getBoundingClientRect();
        return full ? clamp((event.clientX - left) / full) : 0;
    };

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerDown?.(event);
        if (isDisabled || event.button > 0) {
            return;
        }
        isScrubbing.current = true;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        onSeek?.(getPosition(event));
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (isDisabled) {
            return;
        }
        const position = getPosition(event);
        pointerX.current = position * width.current;
        setHovered(position);
        if (isScrubbing.current) {
            onSeek?.(position);
        }
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerUp?.(event);
        isScrubbing.current = false;
    };

    const handlePointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerCancel?.(event);
        isScrubbing.current = false;
    };

    const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event);
        pointerX.current = null;
        setHovered(null);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        if (isDisabled || event.defaultPrevented) {
            return;
        }
        const small = duration ? SEEK_STEP_SECONDS / duration : 0.05;
        const moves: Record<string, number> = {
            ArrowRight: progress + small,
            ArrowUp: progress + small,
            ArrowLeft: progress - small,
            ArrowDown: progress - small,
            PageUp: progress + 0.1,
            PageDown: progress - 0.1,
            Home: 0,
            End: 1,
        };
        if (event.key in moves) {
            event.preventDefault();
            onSeek?.(clamp(moves[event.key]));
        }
    };

    const seekProps = isSeekable && {
        role: 'slider',
        tabIndex: isDisabled ? -1 : 0,
        'aria-valuemin': 0,
        'aria-valuemax': duration ? Math.round(duration) : 100,
        'aria-valuenow': Math.round(clamp(progress) * (duration || 100)),
        'aria-valuetext': duration
            ? `${formatTime(progress * duration)} / ${formatTime(duration)}`
            : undefined,
        'aria-disabled': isDisabled || undefined,
        onKeyDown: handleKeyDown,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerCancel,
        onPointerLeave: handlePointerLeave,
    };
    const hasPlayedLayer = !isLive;
    const isFilled = variant === 'ribbon';

    return (
        <StyledWaveform
            {...slot('root')}
            role={ariaLabel ? 'img' : undefined}
            aria-label={ariaLabel}
            aria-hidden={ariaLabel || isSeekable ? undefined : true}
            {...rest}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onPointerLeave={onPointerLeave}
            {...seekProps}
            ref={mergedRef}
            $height={height}
            $color={color}
            $showFade={showFade}
            $isSeekable={isSeekable && !isDisabled}
            $isDisabled={isDisabled}
        >
            <StyledWaveLayer {...slot('track')} $isTrack={hasPlayedLayer}>
                <svg aria-hidden="true">
                    <StyledWavePath
                        ref={trackPathRef}
                        strokeWidth={barWidth}
                        $isFilled={isFilled}
                    />
                </svg>
            </StyledWaveLayer>
            {hasPlayedLayer && (
                <StyledWaveLayer
                    {...slot('played')}
                    ref={playedRef}
                    $isTrack={false}
                >
                    <svg aria-hidden="true">
                        <StyledWavePath
                            ref={playedPathRef}
                            strokeWidth={barWidth}
                            $isFilled={isFilled}
                        />
                    </svg>
                </StyledWaveLayer>
            )}
            {isSeekable &&
                showTimeOnHover &&
                duration > 0 &&
                hovered !== null && (
                <StyledWaveTime
                    {...slot('time', {
                        style: { left: `${hovered * 100}%` },
                    })}
                    aria-hidden="true"
                >
                    {formatTime(hovered * duration)}
                </StyledWaveTime>
            )}
        </StyledWaveform>
    );
});

Waveform.displayName = 'NSWaveform';

export default configureWaveform(Waveform);
