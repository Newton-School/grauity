import React from 'react';

import { ComponentColor } from '../../foundations';
import { TIMELINE_STATUS_LABELS } from '../Timeline/constants';
import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import { useStepperSlot } from './config';
import StepMarker from './StepMarker';
import {
    StyledStepperBar,
    StyledStepperCompact,
    StyledStepperCompactText,
    StyledStepperCount,
    StyledStepperSegment,
    StyledStepperTrack,
} from './Stepper.styles';
import { StepperProps, StepperStep, StepStatus } from './types';
import { getStepStatus, isStepFinished } from './utils';

const SECONDARY_COLOR = 'var(--text-emphasis-secondary-default, #5b6271)';

const getSegmentColor = (
    status: StepStatus,
    completedColor: ComponentColor
): ComponentColor => {
    if (status === 'failed') {
        return 'error';
    }
    return status === 'completed' ? completedColor : 'brand';
};

interface StepperCompactProps
    extends Pick<
        StepperProps,
        'steps' | 'activeStep' | 'completedColor' | 'onStepClick'
    > {
    getLabel: StepperProps['getCompactLabel'];
}

const StepperCompact = ({
    steps,
    activeStep,
    completedColor,
    onStepClick,
    getLabel,
}: StepperCompactProps) => {
    const slot = useStepperSlot();

    const current = Math.min(Math.max(activeStep, 0), steps.length - 1);
    const step = steps[current];
    const status = getStepStatus(step, current, activeStep);

    const renderSegment = (
        { id, label, isDisabled, ...item }: StepperStep,
        index: number
    ) => {
        const itemStatus = getStepStatus(
            { id, label, ...item },
            index,
            activeStep
        );
        const isClickable =
            onStepClick && isStepFinished(itemStatus) && !isDisabled;

        return (
            <StyledStepperSegment
                {...slot('segment')}
                key={id ?? `${index + 1}`}
                {...(isClickable
                    ? {
                        as: 'button',
                        type: 'button',
                        onClick: () => onStepClick(index),
                    }
                    : { 'aria-hidden': true })}
            >
                {isClickable && <VisuallyHidden>{label}</VisuallyHidden>}
                <StyledStepperBar
                    {...slot('bar')}
                    data-status={itemStatus}
                    $isReached={itemStatus !== 'pending'}
                    $color={getSegmentColor(itemStatus, completedColor)}
                />
            </StyledStepperSegment>
        );
    };

    return (
        <>
            <StyledStepperCompact {...slot('compact')}>
                {step.marker ??
                    ((step.icon || status === 'failed') && (
                        <StepMarker
                            number={current + 1}
                            size="medium"
                            status={status}
                            icon={step.icon}
                            completedColor={completedColor}
                        />
                    ))}
                <StyledStepperCompactText {...slot('compactText')}>
                    <Typography as="div" variant="paragraph-sb-p2">
                        {step.label}
                    </Typography>
                    <VisuallyHidden>
                        {step.statusLabel ?? TIMELINE_STATUS_LABELS[status]}
                    </VisuallyHidden>
                    {step.description && (
                        <Typography
                            as="div"
                            variant="paragraph-md-p3"
                            color={SECONDARY_COLOR}
                        >
                            {step.description}
                        </Typography>
                    )}
                </StyledStepperCompactText>
                <StyledStepperCount {...slot('count')}>
                    {getLabel(current + 1, steps.length)}
                </StyledStepperCount>
            </StyledStepperCompact>
            <StyledStepperTrack {...slot('track')}>
                {steps.map(renderSegment)}
            </StyledStepperTrack>
        </>
    );
};

export default StepperCompact;
