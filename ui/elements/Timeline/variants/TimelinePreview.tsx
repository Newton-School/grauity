import React from 'react';

import HoverCard from '../../HoverCard';
import { useTimelineSlot } from '../config';
import TimelineBody from '../TimelineBody';
import { TimelineEntry } from '../types';

interface TimelinePreviewProps {
    entry: TimelineEntry;
    isActive: boolean;
    placement?: 'top' | 'left';
    children: React.ReactElement;
}

const TimelinePreview = ({
    entry,
    isActive,
    placement = 'top',
    children,
}: TimelinePreviewProps) => {
    const slot = useTimelineSlot();
    const { title, description, timestamp, dateTime, details } = entry;
    const summary = !isActive && (
        <TimelineBody
            title={title}
            description={description}
            timestamp={timestamp}
            dateTime={dateTime}
        >
            {details}
        </TimelineBody>
    );

    return (
        <HoverCard
            {...slot('details')}
            content={summary || details}
            placement={placement}
        >
            {children}
        </HoverCard>
    );
};

export default TimelinePreview;
