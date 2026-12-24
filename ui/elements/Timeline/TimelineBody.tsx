import React from 'react';

import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import { useTimelineSlot } from './config';
import {
    SECONDARY_COLOR,
    TIMELINE_SIZES,
    TIMELINE_STATUS_LABELS,
} from './constants';
import {
    StyledTimelineExtra,
    StyledTimelineHeader,
    StyledTimelineText,
} from './Timeline.styles';
import TimelineAttachments from './TimelineAttachments';
import { TimelineItemProps, TimelineSize } from './types';

interface TimelineBodyProps
    extends Pick<
        TimelineItemProps,
        | 'title'
        | 'description'
        | 'timestamp'
        | 'dateTime'
        | 'status'
        | 'statusLabel'
        | 'attachments'
        | 'children'
    > {
    size?: TimelineSize;
    isTimeHidden?: boolean;
    isSpread?: boolean;
    isBranched?: boolean;
}

export const TimelineTime = ({
    timestamp,
    dateTime,
}: Pick<TimelineItemProps, 'timestamp' | 'dateTime'>) => (
    <Typography as="div" variant="paragraph-md-p4" color={SECONDARY_COLOR}>
        <time dateTime={dateTime}>{timestamp}</time>
    </Typography>
);

const TimelineBody = ({
    title,
    description,
    timestamp,
    dateTime,
    status,
    statusLabel = TIMELINE_STATUS_LABELS[status],
    attachments,
    children,
    size = 'medium',
    isTimeHidden = false,
    isSpread = false,
    isBranched = false,
}: TimelineBodyProps) => {
    const slot = useTimelineSlot();
    const { titleVariant, textVariant } = TIMELINE_SIZES[size];
    const hasTime = Boolean(timestamp) && !isTimeHidden;

    return (
        <>
            <StyledTimelineText {...slot('text')}>
                {statusLabel && <VisuallyHidden>{statusLabel}</VisuallyHidden>}
                {(title || hasTime) && (
                    <StyledTimelineHeader
                        {...slot('header')}
                        $isSpread={isSpread}
                    >
                        {title && (
                            <Typography
                                as="div"
                                variant={titleVariant}
                                color={
                                    status === 'pending'
                                        ? SECONDARY_COLOR
                                        : undefined
                                }
                            >
                                {title}
                            </Typography>
                        )}
                        {hasTime && (
                            <TimelineTime
                                timestamp={timestamp}
                                dateTime={dateTime}
                            />
                        )}
                    </StyledTimelineHeader>
                )}
                {description && (
                    <Typography
                        as="div"
                        variant={textVariant}
                        color={SECONDARY_COLOR}
                    >
                        {description}
                    </Typography>
                )}
                {children && (
                    <StyledTimelineExtra
                        {...slot('extra')}
                        $hasGap={Boolean(title || description || timestamp)}
                    >
                        {children}
                    </StyledTimelineExtra>
                )}
            </StyledTimelineText>
            {attachments?.length > 0 && (
                <TimelineAttachments
                    attachments={attachments}
                    isBranched={isBranched}
                />
            )}
        </>
    );
};

export default TimelineBody;
