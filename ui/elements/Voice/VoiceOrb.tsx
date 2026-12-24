import React, { forwardRef, useEffect, useRef } from 'react';

import { useMergedRefs } from '../../../hooks';
import { grauityIconSizeName } from '../../core';
import { isMotionReduced } from '../../foundations';
import { IconSlot } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import { clamp } from './audio';
import { configureVoiceOrb, useVoiceOrbSlot } from './config';
import { VOICE_ORB_LABELS } from './constants';
import { VoiceOrbProps, VoiceOrbStatus } from './types';
import useAudioLevel from './useAudioLevel';
import useFrameLoop from './useFrameLoop';
import {
    StyledOrbCore,
    StyledOrbHalo,
    StyledOrbRing,
    StyledVoiceOrb,
} from './VoiceOrb.styles';
import { getSwell } from './waves';

const VIEW = 200;
const CENTRE = VIEW / 2;
const INNER_RADIUS = 58;
const MAX_LENGTH = 34;

const getSpeech = (time: number) =>
    clamp(
        (0.5 + 0.5 * Math.sin(time / 170)) *
            (0.55 + 0.45 * Math.sin(time / 430 + 1)) *
            (0.8 + 0.2 * Math.sin(time / 61))
    );

const getSpokes = (levels: number[]) =>
    levels
        .map((level, index) => {
            const angle = (index / levels.length) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
            const end = INNER_RADIUS + Math.max(0.01, level * MAX_LENGTH);
            return `M${(CENTRE + x * INNER_RADIUS).toFixed(2)},${(
                CENTRE +
                y * INNER_RADIUS
            ).toFixed(2)}L${(CENTRE + x * end).toFixed(2)},${(
                CENTRE +
                y * end
            ).toFixed(2)}`;
        })
        .join('');

interface SpokeInput {
    status: VoiceOrbStatus;
    time: number;
    index: number;
    count: number;
    history: number[];
    level: number;
}

const getSpokeLevel = ({
    status,
    time,
    index,
    count,
    history,
    level,
}: SpokeInput) => {
    const fromTop = Math.min(index, count - index);
    if (status === 'listening') {
        return history[fromTop] ?? 0;
    }
    if (status === 'speaking') {
        const angle = (index / count) * Math.PI * 2;
        const ripple =
            0.6 +
            0.25 * Math.sin(angle * 3 + time / 260) +
            0.25 * Math.sin(angle * 5 - time / 190);
        return level * ripple;
    }
    if (status === 'thinking') {
        const head = ((time / 1500) % 1) * count;
        const behind = (((head - index) % count) + count) % count;
        return 0.5 * getSwell(behind, count / 7);
    }
    return 0.05 + 0.05 * Math.sin(time / 900 + (index / count) * Math.PI * 4);
};

const VoiceOrb = forwardRef<HTMLDivElement, VoiceOrbProps>((props, ref) => {
    const {
        status = 'idle',
        stream,
        getLevel: getLevelProp,
        size = 160,
        color = 'brand',
        icon,
        barCount = 48,
        barWidth = 4,
        sensitivity = 1,
        labels,
        children,
        ...rest
    } = props;
    const slot = useVoiceOrbSlot();

    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const pathRef = useRef<SVGPathElement>(null);
    const state = useRef({
        shown: [] as number[],
        history: [] as number[],
        level: 0,
        sampledAt: 0,
    });
    const getLevel = useAudioLevel(stream, getLevelProp);
    const isReduced = useRef(false);
    const hasSound = Boolean(stream || getLevelProp);

    const draw = (time: number) => {
        const { current } = state;
        const isStill = isReduced.current;
        const isLoud = status === 'listening' || status === 'speaking';
        const heard =
            status === 'speaking' && !hasSound && !isStill
                ? getSpeech(time)
                : getLevel();
        const goal = isLoud ? clamp(heard * sensitivity) : 0;
        current.level = Math.max(goal, current.level * 0.88);
        if (time - current.sampledAt > 42) {
            current.history.unshift(current.level);
            current.history.length = Math.min(current.history.length, barCount);
            current.sampledAt = time;
        }
        current.shown.length = barCount;
        for (let index = 0; index < barCount; index += 1) {
            const target = isStill
                ? current.level * 0.6
                : getSpokeLevel({
                    status,
                    time,
                    index,
                    count: barCount,
                    history: current.history,
                    level: current.level,
                });
            const before = current.shown[index] ?? 0;
            current.shown[index] =
                before + (clamp(target) - before) * (isStill ? 1 : 0.28);
        }
        pathRef.current?.setAttribute('d', getSpokes(current.shown));
        rootRef.current?.style.setProperty(
            '--voice-level',
            (isStill ? 0 : current.level).toFixed(3)
        );
        return !isStill || isLoud;
    };
    const wake = useFrameLoop(rootRef, draw);

    useEffect(() => {
        isReduced.current = isMotionReduced(rootRef.current);
    }, [status]);

    useEffect(() => {
        draw(performance.now());
        wake();
    });

    const iconSize = String(
        [16, 20, 24, 28, 32, 36, 40]
            .filter((option) => option <= size * 0.2)
            .pop() ?? 12
    ) as grauityIconSizeName;

    return (
        <StyledVoiceOrb
            {...slot('root')}
            {...rest}
            ref={mergedRef}
            $size={size}
            $color={color}
        >
            <StyledOrbHalo {...slot('halo')} $color={color} />
            <StyledOrbRing
                {...slot('ring')}
                viewBox={`0 0 ${VIEW} ${VIEW}`}
                aria-hidden="true"
            >
                <path ref={pathRef} strokeWidth={barWidth} />
            </StyledOrbRing>
            <StyledOrbCore {...slot('core')} $color={color}>
                {children ?? (
                    <IconSlot
                        icon={icon}
                        size={iconSize}
                        color="currentColor"
                    />
                )}
            </StyledOrbCore>
            <VisuallyHidden>
                <span role="status">
                    {labels?.[status] ?? VOICE_ORB_LABELS[status]}
                </span>
            </VisuallyHidden>
        </StyledVoiceOrb>
    );
});

VoiceOrb.displayName = 'NSVoiceOrb';

export default configureVoiceOrb(VoiceOrb);
