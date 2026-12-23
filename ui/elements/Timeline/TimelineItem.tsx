import React, { forwardRef, useContext } from 'react';

import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import { TIMELINE_SIZES, TIMELINE_STATUS_LABELS } from './constants';
import {
    StyledTimelineConnector,
    StyledTimelineContent,
    StyledTimelineExtra,
    StyledTimelineHeader,
    StyledTimelineItem,
    StyledTimelineRail,
} from './Timeline.styles';
import { TimelineContext } from './TimelineContext';
import TimelineMarker from './TimelineMarker';
import { TimelineItemProps } from './types';

const SECONDARY_COLOR = 'var(--text-emphasis-secondary-default, #5b6271)';

const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(
    (props, ref) => {
        const {
            title,
            description,
            timestamp,
            dateTime,
            status,
            statusLabel = TIMELINE_STATUS_LABELS[status],
            icon,
            marker,
            children,
            ...rest
        } = props;
        const { orientation, size } = useContext(TimelineContext);
        const { contentOffset, titleVariant, textVariant } =
            TIMELINE_SIZES[size];
        const hasText = !!(title || description || timestamp);

        return (
            <StyledTimelineItem
                aria-current={status === 'current' ? 'step' : undefined}
                {...rest}
                ref={ref}
                $isCompleted={status === 'completed'}
            >
                <StyledTimelineConnector aria-hidden="true" />
                <StyledTimelineRail>
                    {marker ?? (
                        <TimelineMarker
                            size={size}
                            status={status}
                            icon={icon}
                        />
                    )}
                </StyledTimelineRail>
                <StyledTimelineContent
                    $offset={
                        orientation === 'vertical' && hasText
                            ? contentOffset
                            : undefined
                    }
                >
                    {statusLabel && (
                        <VisuallyHidden>{statusLabel}</VisuallyHidden>
                    )}
                    {(title || timestamp) && (
                        <StyledTimelineHeader>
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
                            {timestamp && (
                                <Typography
                                    as="div"
                                    variant="paragraph-md-p4"
                                    color={SECONDARY_COLOR}
                                >
                                    <time dateTime={dateTime}>{timestamp}</time>
                                </Typography>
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
                        <StyledTimelineExtra $hasGap={hasText}>
                            {children}
                        </StyledTimelineExtra>
                    )}
                </StyledTimelineContent>
            </StyledTimelineItem>
        );
    }
);

TimelineItem.displayName = 'Timeline.Item';

export default TimelineItem;
