import React from 'react';

import Placeholder from '../Placeholder';
import VisuallyHidden from '../VisuallyHidden';
import { useTimelineSlot } from './config';
import { TIMELINE_SIZES } from './constants';
import {
    StyledTimelineContent,
    StyledTimelineItem,
    StyledTimelineRail,
} from './Timeline.styles';
import { TimelineSize } from './types';

interface TimelineSkeletonProps {
    size: TimelineSize;
    label: string;
    count: number;
}

const TimelineSkeleton = ({ size, label, count }: TimelineSkeletonProps) => {
    const slot = useTimelineSlot();

    const { circleSize, contentOffset } = TIMELINE_SIZES[size];

    return (
        <>
            {Array.from({ length: count }, (_, index) => (
                <StyledTimelineItem
                    {...slot('item')}
                    key={index}
                    aria-hidden={index > 0 || undefined}
                    $isCompleted={false}
                    $isUpcoming={false}
                >
                    <StyledTimelineRail {...slot('rail')}>
                        <Placeholder
                            width={`${circleSize}px`}
                            height={`${circleSize}px`}
                            borderRadius="var(--corner-radius-full, 9999px)"
                        />
                    </StyledTimelineRail>
                    <StyledTimelineContent
                        {...slot('content')}
                        $offset={contentOffset}
                    >
                        {index === 0 && (
                            <VisuallyHidden>{label}</VisuallyHidden>
                        )}
                        <Placeholder
                            width="40%"
                            height="14px"
                            borderRadius="var(--corner-radius-4px, 4px)"
                            margin="0 0 8px"
                        />
                        <Placeholder
                            width="80%"
                            height="12px"
                            borderRadius="var(--corner-radius-4px, 4px)"
                        />
                    </StyledTimelineContent>
                </StyledTimelineItem>
            ))}
        </>
    );
};

export default TimelineSkeleton;
