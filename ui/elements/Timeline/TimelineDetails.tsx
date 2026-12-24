import React, { useContext } from 'react';

import HoverCard from '../HoverCard';
import VisuallyHidden from '../VisuallyHidden';
import { useTimelineSlot } from './config';
import { StyledTimelineDetailsButton } from './Timeline.styles';
import { TimelineContext } from './TimelineContext';
import { TimelineItemProps } from './types';

type TimelineDetailsProps = Pick<
    TimelineItemProps,
    'title' | 'details' | 'children'
>;

const TimelineDetails = ({
    title,
    details,
    children,
}: TimelineDetailsProps) => {
    const slot = useTimelineSlot();
    const { detailsLabel } = useContext(TimelineContext);

    return (
        <HoverCard {...slot('details')} content={details}>
            <StyledTimelineDetailsButton type="button">
                {children}
                <VisuallyHidden>
                    {detailsLabel} {title}
                </VisuallyHidden>
            </StyledTimelineDetailsButton>
        </HoverCard>
    );
};

export default TimelineDetails;
