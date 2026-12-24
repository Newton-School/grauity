import React, { useContext, useRef } from 'react';

import { useSwipe } from '../../../../hooks';
import { clamp } from '../../../../hooks/useSwipe';
import { COMPONENT_COLORS } from '../../../foundations';
import { useTimelineSlot } from '../config';
import { TimelineContext } from '../TimelineContext';
import TimelineNode from '../TimelineNode';
import { TimelineVariantProps } from '../types';
import { getProgressIndex, splitEntry } from '../utils';
import {
    ORBIT_RADIUS,
    ORBIT_STEP,
    StyledOrbit,
    StyledOrbitDial,
    StyledOrbitMarker,
    StyledOrbitNode,
    StyledOrbitPanels,
    StyledOrbitProgress,
    StyledOrbitScale,
    StyledOrbitTicks,
    StyledOrbitTime,
    StyledOrbitTrack,
} from './TimelineOrbit.styles';
import TimelinePreview from './TimelinePreview';
import TimelineTabLabel from './TimelineTabLabel';
import useTimelineTabs from './useTimelineTabs';

const REACH = 4;
const FLICK_PROJECTION = 160;
const TICKS_PER_STEP = 5;
const PIXELS_PER_STEP = (ORBIT_RADIUS * Math.PI * ORBIT_STEP) / 180;

const TimelineOrbit = (props: TimelineVariantProps) => {
    const { entries, ariaLabel } = props;
    const slot = useTimelineSlot();
    const { completedColor } = useContext(TimelineContext);
    const dialRef = useRef<HTMLDivElement>(null);
    const { currentIndex, select, getTabProps, getPanelProps } =
        useTimelineTabs(props);

    const setTurn = (steps: number) =>
        dialRef.current?.style.setProperty(
            '--timeline-turn',
            `${(steps * ORBIT_STEP).toFixed(2)}deg`
        );

    useSwipe({
        ref: dialRef,
        axis: 'x',
        isEnabled: entries.length > 1,
        onMove: (distance) =>
            setTurn(
                clamp(
                    distance / PIXELS_PER_STEP,
                    currentIndex - entries.length + 0.6,
                    currentIndex + 0.4
                )
            ),
        onEnd: ({ distance, velocity, isCancelled }) => {
            setTurn(0);
            if (!isCancelled) {
                const travel = distance + velocity * FLICK_PROJECTION;
                select(currentIndex - travel / PIXELS_PER_STEP);
            }
        },
    });

    const progressIndex = getProgressIndex(entries);
    const progressStart = clamp(-currentIndex, -REACH, 0);
    const progressEnd = clamp(progressIndex - currentIndex, -REACH, REACH);
    const progressLength = Math.max(progressEnd - progressStart, 0);
    const center = ORBIT_RADIUS + 1;
    const circleProps = { cx: center, cy: center, r: ORBIT_RADIUS };

    return (
        <StyledOrbit {...slot('list')}>
            <StyledOrbitDial
                {...slot('dial')}
                ref={dialRef}
                role="tablist"
                aria-label={ariaLabel}
            >
                <StyledOrbitScale
                    {...slot('path')}
                    aria-hidden="true"
                    width={center * 2}
                    height={center * 2}
                >
                    <StyledOrbitTicks
                        cx={center}
                        cy={center}
                        r={ORBIT_RADIUS - 10}
                        pathLength={(360 / ORBIT_STEP) * TICKS_PER_STEP}
                        strokeDasharray="0.09 0.91"
                        strokeDashoffset={0.045}
                        $offset={-currentIndex}
                    />
                    <StyledOrbitTrack {...circleProps} />
                    <StyledOrbitProgress
                        {...circleProps}
                        pathLength={360}
                        strokeDasharray={`${progressLength * ORBIT_STEP} 360`}
                        strokeDashoffset={90 - progressStart * ORBIT_STEP - 360}
                        $color={COMPONENT_COLORS[completedColor].solid}
                    />
                </StyledOrbitScale>
                {entries.map((entry, index) => {
                    const offset = index - currentIndex;
                    return (
                        <TimelinePreview
                            key={entry.entryKey}
                            entry={entry}
                            isActive={index === currentIndex}
                        >
                            <StyledOrbitNode
                                {...slot('node')}
                                {...getTabProps(index)}
                                $offset={clamp(offset, -REACH - 1, REACH + 1)}
                                $isVisible={Math.abs(offset) <= REACH}
                            >
                                <StyledOrbitTime
                                    aria-hidden="true"
                                    $isActive={offset === 0}
                                >
                                    {entry.timestamp}
                                </StyledOrbitTime>
                                <StyledOrbitMarker $isActive={offset === 0}>
                                    <TimelineNode
                                        {...splitEntry(entry).node}
                                        isInTab
                                    />
                                </StyledOrbitMarker>
                                <TimelineTabLabel
                                    entry={entry}
                                    position={index}
                                />
                            </StyledOrbitNode>
                        </TimelinePreview>
                    );
                })}
            </StyledOrbitDial>
            <StyledOrbitPanels
                entries={entries}
                currentIndex={currentIndex}
                getPanelProps={getPanelProps}
            />
        </StyledOrbit>
    );
};

export default TimelineOrbit;
