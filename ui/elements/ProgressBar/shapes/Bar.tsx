import React from 'react';

import { useProgressBarSlot } from '../config';
import { PROGRESS_BAR_HEIGHT_MAPPING } from '../constants';
import { ProgressShapeProps } from '../types';
import {
    StyledProgressBuffer,
    StyledProgressFill,
    StyledProgressPart,
    StyledProgressParts,
    StyledProgressSweep,
    StyledProgressTrack,
} from './Bar.styles';

const PART_GAP = 2;

const moveTo = (percent: number) => ({
    transform: `translateX(${percent - 100}%)`,
});

const Bar = ({
    percent,
    previousPercent,
    color,
    size,
    thickness,
    isIndeterminate,
    isPaused,
    shouldAnimateOnMount,
    isCelebrating,
    bufferPercent,
    parts,
    activePart,
    onPartHover,
    trackProps,
}: ProgressShapeProps) => {
    const slot = useProgressBarSlot();

    const renderParts = () => (
        <StyledProgressParts $shouldAnimateOnMount={shouldAnimateOnMount}>
            {parts
                .filter(({ start, end }) => end > start)
                .map((part) => (
                    <StyledProgressPart
                        {...slot('part', {
                            style: {
                                clipPath: `inset(0 ${100 - part.end}% 0 ${
                                    part.start
                                        ? `calc(${part.start}% + ${PART_GAP}px)`
                                        : 0
                                } round 2px)`,
                            },
                        })}
                        key={part.key}
                        $color={part.color}
                        $isDimmed={
                            activePart != null && activePart !== part.key
                        }
                        onPointerEnter={() => onPartHover?.(part.key)}
                        onPointerLeave={() => onPartHover?.(null)}
                    />
                ))}
        </StyledProgressParts>
    );

    const renderFill = () => (
        <>
            {bufferPercent !== undefined && !isIndeterminate && (
                <StyledProgressBuffer
                    {...slot('buffer', { style: moveTo(bufferPercent) })}
                    $color={color}
                />
            )}
            <StyledProgressFill
                {...slot('fill', {
                    style: isIndeterminate ? undefined : moveTo(percent),
                })}
                $color={color}
                $isIndeterminate={isIndeterminate}
                $isPaused={isPaused}
                $shouldAnimateOnMount={shouldAnimateOnMount}
            >
                {!isIndeterminate && percent > previousPercent && (
                    <StyledProgressSweep key={percent} />
                )}
            </StyledProgressFill>
        </>
    );

    return (
        <StyledProgressTrack
            {...slot('track')}
            {...trackProps}
            $color={color}
            $height={thickness ?? PROGRESS_BAR_HEIGHT_MAPPING[size]}
            $isCelebrating={isCelebrating}
        >
            {parts ? renderParts() : renderFill()}
        </StyledProgressTrack>
    );
};

export default Bar;
