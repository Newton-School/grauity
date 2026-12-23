import React from 'react';

import { grauityIconName } from '../../core';
import { Icon } from '../Icon';
import { TIMELINE_SIZES, TIMELINE_STATUS_ICONS } from './constants';
import { StyledTimelineDot, StyledTimelineMarker } from './Timeline.styles';
import { TimelineSize, TimelineStatus } from './types';

interface TimelineMarkerProps {
    size: TimelineSize;
    status?: TimelineStatus;
    icon?: grauityIconName;
}

const TimelineMarker = ({ size, status, icon }: TimelineMarkerProps) => {
    const iconName = icon ?? TIMELINE_STATUS_ICONS[status];

    if (!iconName && !status) {
        return <StyledTimelineDot $size={size} aria-hidden="true" />;
    }

    return (
        <StyledTimelineMarker $size={size} $status={status} aria-hidden="true">
            {iconName && (
                <Icon
                    name={iconName}
                    size={TIMELINE_SIZES[size].iconSize}
                    color="currentColor"
                />
            )}
            {!iconName && status === 'current' && (
                <StyledTimelineDot $size={size} $status={status} />
            )}
        </StyledTimelineMarker>
    );
};

export default TimelineMarker;
