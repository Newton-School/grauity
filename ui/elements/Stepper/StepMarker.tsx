import React from 'react';

import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { StyledTimelineMarker } from '../Timeline/Timeline.styles';
import TimelineMarker from '../Timeline/TimelineMarker';
import { TimelineSize } from '../Timeline/types';
import { useStepperSlot } from './config';
import { StyledStepNumber } from './Stepper.styles';
import { StepStatus } from './types';
import { isStepFinished } from './utils';

interface StepMarkerProps {
    number: number;
    size: TimelineSize;
    status: StepStatus;
    icon?: IconValue;
    completedColor?: ComponentColor;
}

const StepMarker = ({
    number,
    size,
    status,
    icon,
    completedColor,
}: StepMarkerProps) => {
    const slot = useStepperSlot();

    return icon || isStepFinished(status) ? (
        <TimelineMarker
            size={size}
            status={status}
            icon={icon}
            color={status === 'completed' ? completedColor : undefined}
        />
    ) : (
        <StyledTimelineMarker
            {...slot('marker')}
            $size={size}
            $status={status}
            aria-hidden="true"
        >
            <StyledStepNumber {...slot('stepNumber')}>
                {number}
            </StyledStepNumber>
        </StyledTimelineMarker>
    );
};

export default StepMarker;
