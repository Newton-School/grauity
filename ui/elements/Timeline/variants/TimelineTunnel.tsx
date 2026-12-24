import React, { useContext } from 'react';

import {
    COMPONENT_COLORS,
    ComponentColor,
    resetPointerTilt,
    trackPointerTilt,
} from '../../../foundations';
import { useTimelineSlot } from '../config';
import TimelineBody from '../TimelineBody';
import { TimelineContext } from '../TimelineContext';
import TimelineNode from '../TimelineNode';
import { TimelineEntry, TimelineStatus, TimelineVariantProps } from '../types';
import { splitEntry } from '../utils';
import TimelinePreview from './TimelinePreview';
import TimelineTabLabel from './TimelineTabLabel';
import {
    StyledTunnel,
    StyledTunnelCard,
    StyledTunnelContent,
    StyledTunnelMarker,
    StyledTunnelScale,
    StyledTunnelStage,
    StyledTunnelTick,
} from './TimelineTunnel.styles';
import useTimelineTabs from './useTimelineTabs';

const FAR_AWAY = '-10';

const trackPointer = ({
    currentTarget,
    clientY,
}: React.PointerEvent<HTMLElement>) => {
    const { top, height } = currentTarget.getBoundingClientRect();
    const count = currentTarget.childElementCount;
    currentTarget.style.setProperty(
        '--timeline-pointer',
        (((clientY - top) / height) * count - 0.5).toFixed(2)
    );
};

const resetPointer = ({ currentTarget }: React.PointerEvent<HTMLElement>) =>
    currentTarget.style.setProperty('--timeline-pointer', FAR_AWAY);

const TimelineTunnel = (props: TimelineVariantProps) => {
    const { entries, ariaLabel } = props;
    const slot = useTimelineSlot();
    const { completedColor } = useContext(TimelineContext);
    const { currentIndex, select, getTabProps, getPanelProps } =
        useTimelineTabs(props);

    const getColor = ({ status, color }: TimelineEntry) => {
        const statusColors: Partial<Record<TimelineStatus, ComponentColor>> = {
            completed: completedColor,
            current: 'brand',
            failed: 'error',
        };
        const lineColor = color ?? statusColors[status];
        return lineColor
            ? COMPONENT_COLORS[lineColor].solid
            : 'var(--border-moderate-primary-default, #c9cfd9)';
    };

    return (
        <StyledTunnel {...slot('list')}>
            <StyledTunnelStage
                onPointerMove={trackPointerTilt}
                onPointerLeave={resetPointerTilt}
            >
                {entries.map((entry, index) => {
                    const { body, node, rest } = splitEntry(entry);
                    const cardProps = rest as React.HTMLAttributes<HTMLElement>;
                    const offset = index - currentIndex;
                    return (
                        <StyledTunnelCard
                            {...cardProps}
                            {...slot('panel', rest)}
                            {...getPanelProps(index)}
                            key={entry.entryKey}
                            onClick={(event) => {
                                cardProps.onClick?.(event);
                                if (offset > 0) {
                                    select(index);
                                }
                            }}
                            $offset={offset}
                            $layer={entries.length - index}
                            $color={getColor(entry)}
                        >
                            <StyledTunnelContent $isActive={offset === 0}>
                                <StyledTunnelMarker {...slot('node')}>
                                    <TimelineNode {...node} />
                                </StyledTunnelMarker>
                                <TimelineBody {...body} />
                            </StyledTunnelContent>
                        </StyledTunnelCard>
                    );
                })}
            </StyledTunnelStage>
            <StyledTunnelScale
                {...slot('scale')}
                role="tablist"
                aria-label={ariaLabel}
                aria-orientation="vertical"
                onPointerMove={trackPointer}
                onPointerLeave={resetPointer}
                $count={entries.length}
            >
                {entries.map((entry, index) => (
                    <TimelinePreview
                        key={entry.entryKey}
                        entry={entry}
                        isActive={index === currentIndex}
                        placement="left"
                    >
                        <StyledTunnelTick
                            {...getTabProps(index)}
                            $position={index}
                            $isActive={index === currentIndex}
                            $color={getColor(entry)}
                        >
                            <span data-time aria-hidden="true">
                                {entry.timestamp}
                            </span>
                            <TimelineTabLabel entry={entry} position={index} />
                        </StyledTunnelTick>
                    </TimelinePreview>
                ))}
            </StyledTunnelScale>
        </StyledTunnel>
    );
};

export default TimelineTunnel;
