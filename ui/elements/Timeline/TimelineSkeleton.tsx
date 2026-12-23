import React from 'react';

import Placeholder from '../Placeholder';
import VisuallyHidden from '../VisuallyHidden';
import { LOADING_ITEMS_COUNT, TIMELINE_SIZES } from './constants';
import {
    StyledTimelineContent,
    StyledTimelineItem,
    StyledTimelineRail,
} from './Timeline.styles';
import { TimelineSize } from './types';

const TimelineSkeleton = ({ size }: { size: TimelineSize }) => {
    const { circleSize, contentOffset } = TIMELINE_SIZES[size];

    return (
        <>
            {Array.from({ length: LOADING_ITEMS_COUNT }, (_, index) => (
                <StyledTimelineItem
                    key={index}
                    aria-hidden={index > 0 || undefined}
                    $isCompleted={false}
                >
                    <StyledTimelineRail>
                        <Placeholder
                            width={`${circleSize}px`}
                            height={`${circleSize}px`}
                            borderRadius="var(--corner-radius-full, 9999px)"
                        />
                    </StyledTimelineRail>
                    <StyledTimelineContent $offset={contentOffset}>
                        {index === 0 && (
                            <VisuallyHidden>Loading</VisuallyHidden>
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
