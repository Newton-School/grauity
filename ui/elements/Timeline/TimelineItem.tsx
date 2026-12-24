import React, { forwardRef, useContext } from 'react';

import { COMPONENT_COLORS } from '../../foundations';
import { useTimelineSlot } from './config';
import { TIMELINE_SIZES } from './constants';
import {
    StyledTimelineConnector,
    StyledTimelineContent,
    StyledTimelineItem,
    StyledTimelineRail,
    StyledTimelineTime,
} from './Timeline.styles';
import TimelineBody, { TimelineTime } from './TimelineBody';
import { TimelineContext } from './TimelineContext';
import TimelineNode from './TimelineNode';
import { TimelineItemProps } from './types';
import { splitEntry } from './utils';

const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(
    (props, ref) => {
        const { body, node, rest } = splitEntry(props);
        const { title, description, timestamp, dateTime, status, attachments } =
            body;
        const slot = useTimelineSlot();

        const { orientation, size, timestampPosition, completedColor } =
            useContext(TimelineContext);
        const { contentOffset } = TIMELINE_SIZES[size];
        const isVertical = orientation === 'vertical';
        const hasText = !!(title || description || timestamp);
        const isTimestampFirst = timestampPosition === 'start' && isVertical;

        return (
            <StyledTimelineItem
                aria-current={status === 'current' ? 'step' : undefined}
                {...rest}
                {...slot('item', rest)}
                ref={ref}
                $isCompleted={status === 'completed'}
                $isUpcoming={status === 'pending' || status === 'current'}
                $hasBranches={isVertical && attachments?.length > 0}
                $lineColor={COMPONENT_COLORS[completedColor].solid}
            >
                {isTimestampFirst && (
                    <StyledTimelineTime
                        {...slot('time')}
                        $offset={contentOffset}
                    >
                        {timestamp && (
                            <TimelineTime
                                timestamp={timestamp}
                                dateTime={dateTime}
                            />
                        )}
                    </StyledTimelineTime>
                )}
                <StyledTimelineConnector
                    {...slot('connector')}
                    aria-hidden="true"
                />
                <StyledTimelineRail {...slot('rail')}>
                    <TimelineNode {...node} />
                </StyledTimelineRail>
                <StyledTimelineContent
                    {...slot('content')}
                    $offset={isVertical && hasText ? contentOffset : undefined}
                >
                    <TimelineBody
                        {...body}
                        size={size}
                        isTimeHidden={isTimestampFirst}
                        isSpread={timestampPosition === 'end' && isVertical}
                        isBranched={isVertical}
                    />
                </StyledTimelineContent>
            </StyledTimelineItem>
        );
    }
);

TimelineItem.displayName = 'NSTimeline.Item';

export default TimelineItem;
