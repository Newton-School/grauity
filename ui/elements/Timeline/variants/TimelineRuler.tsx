import React, { useContext, useMemo } from 'react';

import { COMPONENT_COLORS } from '../../../foundations';
import { isInteractiveTarget } from '../../SortableList/utils';
import { useTimelineSlot } from '../config';
import { TimelineContext } from '../TimelineContext';
import TimelineNode from '../TimelineNode';
import { TimelineVariantProps } from '../types';
import { getProgressIndex, splitEntry } from '../utils';
import { getRulerScale } from './dateScale';
import TimelinePreview from './TimelinePreview';
import {
    StyledRuler,
    StyledRulerLabel,
    StyledRulerLine,
    StyledRulerMarker,
    StyledRulerNeedle,
    StyledRulerNode,
    StyledRulerPanels,
    StyledRulerScale,
    StyledRulerTick,
} from './TimelineRuler.styles';
import TimelineTabLabel from './TimelineTabLabel';
import useTimelineTabs from './useTimelineTabs';

const FAR_AWAY = '-100';

const getPointerPosition = ({
    currentTarget,
    clientX,
}: React.MouseEvent<HTMLElement>) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    return width > 0 ? ((clientX - left) / width) * 100 : 0;
};

const TimelineRuler = (props: TimelineVariantProps) => {
    const { entries, formatDate, ariaLabel } = props;
    const slot = useTimelineSlot();
    const { completedColor } = useContext(TimelineContext);
    const { currentIndex, select, getTabProps, getPanelProps } =
        useTimelineTabs(props);
    const { positions, levels, ticks } = useMemo(
        () => getRulerScale(entries, formatDate),
        [entries, formatDate]
    );
    const color = COMPONENT_COLORS[completedColor].solid;
    const progress = positions[getProgressIndex(entries)] ?? 0;

    const selectNearest = (pointer: number) => {
        const distances = positions.map((position) =>
            Math.abs(position - pointer)
        );
        select(distances.indexOf(Math.min(...distances)));
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.target as Node)) {
            return;
        }
        const pointer = getPointerPosition(event);
        event.currentTarget.style.setProperty(
            '--timeline-pointer',
            pointer.toFixed(1)
        );
        if (event.buttons === 1) {
            selectNearest(pointer);
        }
    };

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        if (!isInteractiveTarget(event.target, event.currentTarget)) {
            selectNearest(getPointerPosition(event));
        }
    };

    return (
        <StyledRuler {...slot('list')} $levelCount={Math.max(...levels, 0) + 1}>
            <StyledRulerScale
                {...slot('scale')}
                role="tablist"
                aria-label={ariaLabel}
                onClick={handleClick}
                onPointerMove={handlePointerMove}
                onPointerLeave={({ currentTarget }) =>
                    currentTarget.style.setProperty(
                        '--timeline-pointer',
                        FAR_AWAY
                    )
                }
            >
                <StyledRulerLine {...slot('path')} aria-hidden="true" />
                <StyledRulerLine
                    aria-hidden="true"
                    $color={color}
                    $length={progress / 100}
                />
                {ticks.map(({ position, label }) => (
                    <React.Fragment key={position}>
                        <StyledRulerTick
                            aria-hidden="true"
                            $position={position}
                            $isMajor={label !== undefined}
                        />
                        {label && (
                            <StyledRulerLabel $position={position}>
                                {label}
                            </StyledRulerLabel>
                        )}
                    </React.Fragment>
                ))}
                <StyledRulerNeedle
                    {...slot('connector')}
                    aria-hidden="true"
                    $position={positions[currentIndex]}
                    $color={color}
                />
                {entries.map((entry, index) => (
                    <TimelinePreview
                        key={entry.entryKey}
                        entry={entry}
                        isActive={index === currentIndex}
                    >
                        <StyledRulerNode
                            {...slot('node')}
                            {...getTabProps(index)}
                            $position={positions[index]}
                            $level={levels[index]}
                            $isActive={index === currentIndex}
                        >
                            <StyledRulerMarker
                                $isActive={index === currentIndex}
                            >
                                <TimelineNode
                                    {...splitEntry(entry).node}
                                    isInTab
                                />
                            </StyledRulerMarker>
                            <TimelineTabLabel entry={entry} position={index} />
                        </StyledRulerNode>
                    </TimelinePreview>
                ))}
            </StyledRulerScale>
            <StyledRulerPanels
                entries={entries}
                currentIndex={currentIndex}
                getPanelProps={getPanelProps}
            />
        </StyledRuler>
    );
};

export default TimelineRuler;
