import React from 'react';

import { StyledTimelineMarker } from '../Timeline/Timeline.styles';
import TimelineMarker from '../Timeline/TimelineMarker';
import { TimelineSize } from '../Timeline/types';
import { StyledStepNumber } from './Stepper.styles';
import { StepStatus } from './types';
import { isStepFinished } from './utils';

interface StepMarkerProps {
    number: number;
    size: TimelineSize;
    status: StepStatus;
}

const StepMarker = ({ number, size, status }: StepMarkerProps) =>
    isStepFinished(status) ? (
        <TimelineMarker size={size} status={status} />
    ) : (
        <StyledTimelineMarker $size={size} $status={status} aria-hidden="true">
            <StyledStepNumber $size={size}>{number}</StyledStepNumber>
        </StyledTimelineMarker>
    );

export default StepMarker;
