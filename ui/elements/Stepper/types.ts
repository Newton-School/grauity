import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import {
    TimelineOrientation,
    TimelineSize,
    TimelineStatus,
} from '../Timeline/types';
import { type StepperSlot } from './config';

export type StepStatus = TimelineStatus;

export interface StepperStep {
    id?: string | number;
    label: React.ReactNode;
    description?: React.ReactNode;
    status?: StepStatus;
    statusLabel?: string;
    icon?: IconValue;
    marker?: React.ReactNode;
    isDisabled?: boolean;
}

export interface StepperProps
    extends React.HTMLAttributes<HTMLDivElement>,
        SlotProps<StepperSlot> {
    steps: StepperStep[];
    activeStep?: number;
    onStepClick?: (index: number) => void;
    orientation?: TimelineOrientation;
    size?: TimelineSize;
    completedColor?: ComponentColor;
    isCompactWhenNarrow?: boolean;
    getCompactLabel?: (stepNumber: number, stepCount: number) => string;
    ariaLabel?: string;
}
