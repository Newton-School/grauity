import React from 'react';

import { ComponentColor } from '../../foundations';
import { IconSlot, IconValue } from '../Icon';
import { useTimelineSlot } from './config';
import { TIMELINE_SIZES, TIMELINE_STATUS_ICONS } from './constants';
import { StyledTimelineDot, StyledTimelineMarker } from './Timeline.styles';
import { TimelineSize, TimelineStatus } from './types';

interface TimelineMarkerProps {
    size: TimelineSize;
    status?: TimelineStatus;
    icon?: IconValue;
    color?: ComponentColor;
}

const TimelineMarker = ({ size, status, icon, color }: TimelineMarkerProps) => {
    const slot = useTimelineSlot();

    const markerIcon =
        icon === undefined ? TIMELINE_STATUS_ICONS[status] : icon;

    if (!markerIcon && !status) {
        return (
            <StyledTimelineDot
                {...slot('dot')}
                $size={size}
                $color={color}
                aria-hidden="true"
            />
        );
    }

    return (
        <StyledTimelineMarker
            {...slot('marker')}
            $size={size}
            $status={status}
            $color={color}
            aria-hidden="true"
        >
            <IconSlot
                icon={markerIcon}
                size={TIMELINE_SIZES[size].iconSize}
                color="currentColor"
                isDrawn
            />
            {!markerIcon && status === 'current' && (
                <StyledTimelineDot
                    {...slot('dot')}
                    $size={size}
                    $status={status}
                />
            )}
        </StyledTimelineMarker>
    );
};

export default TimelineMarker;
