import React from 'react';

import {
    TimelineOrientation,
    TimelineSize,
    TimelineStatus,
} from '../Timeline/types';

export type StepStatus = TimelineStatus;

export interface StepperStep {
    id?: string | number;
    label: React.ReactNode;
    description?: React.ReactNode;
    status?: StepStatus;
    isDisabled?: boolean;
}

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
    steps: StepperStep[];
    activeStep?: number;
    onStepClick?: (index: number) => void;
    orientation?: TimelineOrientation;
    size?: TimelineSize;
    isCompactOnMobile?: boolean;
    ariaLabel?: string;
}
