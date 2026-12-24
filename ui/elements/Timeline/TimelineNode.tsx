import React, { useContext } from 'react';

import { TimelineContext } from './TimelineContext';
import TimelineDetails from './TimelineDetails';
import TimelineMarker from './TimelineMarker';
import { TimelineItemProps } from './types';

interface TimelineNodeProps
    extends Pick<
        TimelineItemProps,
        'title' | 'status' | 'icon' | 'color' | 'marker' | 'details'
    > {
    isInTab?: boolean;
}

const TimelineNode = ({
    title,
    status,
    icon,
    color,
    marker,
    details,
    isInTab = false,
}: TimelineNodeProps) => {
    const { size, completedColor } = useContext(TimelineContext);
    const statusColor = status === 'completed' ? completedColor : undefined;
    const node = marker ?? (
        <TimelineMarker
            size={size}
            status={status}
            icon={icon}
            color={color ?? statusColor}
        />
    );

    return details && !isInTab ? (
        <TimelineDetails title={title} details={details}>
            {node}
        </TimelineDetails>
    ) : (
        <>{node}</>
    );
};

export default TimelineNode;
