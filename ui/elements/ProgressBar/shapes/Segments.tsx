import React from 'react';

import { toMotionTime } from '../../../foundations';
import { useProgressBarSlot } from '../config';
import { DEFAULT_SEGMENTS, PROGRESS_BAR_HEIGHT_MAPPING } from '../constants';
import { ProgressShapeProps } from '../types';
import {
    StyledSegment,
    StyledSegmentFill,
    StyledSegments,
} from './Segments.styles';

const TOTAL_DELAY = 400;
const PULSE_DURATION = 1600;

const getShare = (percent: number, index: number, steps: number) =>
    Math.min(1, Math.max(0, (percent / 100) * steps - index));

const Segments = ({
    percent,
    previousPercent,
    color,
    size,
    thickness,
    steps = DEFAULT_SEGMENTS,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    trackProps,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const count = Math.max(1, Math.round(steps));
    const stagger = Math.min(40, TOTAL_DELAY / count);
    const first = Math.floor((previousPercent / 100) * count);
    const last = Math.ceil((percent / 100) * count);

    const getDelay = (index: number) => {
        const position =
            percent >= previousPercent
                ? index - first
                : Math.floor((previousPercent / 100) * count) - index;
        return toMotionTime(Math.max(0, position) * stagger);
    };

    return (
        <StyledSegments
            {...slot('track')}
            {...trackProps}
            $height={thickness ?? PROGRESS_BAR_HEIGHT_MAPPING[size]}
            $gap={count > 24 ? 3 : 4}
            $color={color}
        >
            {Array.from({ length: count }, (_, index) => {
                const share = getShare(percent, index, count);
                const isNew =
                    !isIndeterminate &&
                    percent > previousPercent &&
                    index >= first &&
                    index < last;
                return (
                    <StyledSegment
                        {...slot('segment', {
                            style: {
                                animationDelay: isIndeterminate
                                    ? `${(index / count) * PULSE_DURATION}ms`
                                    : getDelay(index),
                                animationPlayState: isPaused
                                    ? 'paused'
                                    : undefined,
                            },
                        })}
                        key={`${index + 1}`}
                        data-filled={share === 1 || undefined}
                        $isNew={isNew}
                        $isIndeterminate={isIndeterminate}
                    >
                        {!isIndeterminate && (
                            <StyledSegmentFill
                                {...slot('fill', {
                                    style: {
                                        transform: `scaleX(${share})`,
                                        transitionDelay: getDelay(index),
                                        animationDelay: toMotionTime(
                                            index * stagger
                                        ),
                                    },
                                })}
                                $shouldAnimateOnMount={shouldAnimateOnMount}
                            />
                        )}
                    </StyledSegment>
                );
            })}
        </StyledSegments>
    );
};

export default Segments;
