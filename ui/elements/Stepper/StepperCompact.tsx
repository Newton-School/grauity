import React from 'react';

import { TIMELINE_STATUS_LABELS } from '../Timeline/constants';
import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import StepMarker from './StepMarker';
import {
    StyledStepperBar,
    StyledStepperCompact,
    StyledStepperCompactText,
    StyledStepperTrack,
} from './Stepper.styles';
import { StepperStep, StepStatus } from './types';

const SECONDARY_COLOR = 'var(--text-emphasis-secondary-default, #5b6271)';

interface StepperCompactProps {
    step: StepperStep;
    status: StepStatus;
    number: number;
    count: number;
}

const StepperCompact = ({
    step,
    status,
    number,
    count,
}: StepperCompactProps) => (
    <>
        <StyledStepperCompact>
            <StepMarker number={number} size="medium" status={status} />
            <StyledStepperCompactText>
                <Typography
                    as="div"
                    variant="paragraph-md-p4"
                    color={SECONDARY_COLOR}
                >
                    Step {number} of {count}
                </Typography>
                <VisuallyHidden>
                    {TIMELINE_STATUS_LABELS[status]}
                </VisuallyHidden>
                <Typography as="div" variant="paragraph-sb-p3">
                    {step.label}
                </Typography>
                {step.description && (
                    <Typography
                        as="div"
                        variant="paragraph-md-p4"
                        color={SECONDARY_COLOR}
                    >
                        {step.description}
                    </Typography>
                )}
            </StyledStepperCompactText>
        </StyledStepperCompact>
        <StyledStepperTrack aria-hidden="true">
            <StyledStepperBar $progress={number / count} $status={status} />
        </StyledStepperTrack>
    </>
);

export default StepperCompact;
