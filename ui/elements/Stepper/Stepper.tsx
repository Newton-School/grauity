import React, { forwardRef } from 'react';

import { useIsNarrow, useMergedRefs } from '../../../hooks';
import { BREAKPOINTS } from '../../foundations';
import Timeline from '../Timeline';
import { configureStepper, useStepperSlot } from './config';
import StepMarker from './StepMarker';
import { StyledStepButton } from './Stepper.styles';
import StepperCompact from './StepperCompact';
import { StepperProps } from './types';
import { getStepStatus, isStepFinished } from './utils';

const getDefaultCompactLabel = (stepNumber: number, stepCount: number) =>
    `Step ${stepNumber} of ${stepCount}`;

const Stepper = forwardRef<HTMLDivElement, StepperProps>((props, ref) => {
    const {
        steps,
        activeStep = 0,
        onStepClick,
        orientation = 'horizontal',
        size = 'medium',
        completedColor = 'brand',
        isCompactWhenNarrow = true,
        getCompactLabel = getDefaultCompactLabel,
        ariaLabel = 'Progress',
        ...rest
    } = props;
    const slot = useStepperSlot();

    const { ref: widthRef, isNarrow } = useIsNarrow(BREAKPOINTS.mobile);
    const mergedRef = useMergedRefs(ref, widthRef);

    if (!steps?.length) {
        return null;
    }

    if (isNarrow && isCompactWhenNarrow) {
        return (
            <div
                {...slot('root')}
                role="group"
                aria-label={ariaLabel}
                {...rest}
                ref={mergedRef}
            >
                <StepperCompact
                    steps={steps}
                    activeStep={activeStep}
                    completedColor={completedColor}
                    onStepClick={onStepClick}
                    getLabel={getCompactLabel}
                />
            </div>
        );
    }

    return (
        <Timeline
            {...slot('root')}
            {...rest}
            ref={mergedRef}
            orientation={orientation}
            size={size}
            ariaLabel={ariaLabel}
            completedColor={completedColor}
            items={steps.map((step, index) => {
                const status = getStepStatus(step, index, activeStep);
                const isClickable =
                    onStepClick && isStepFinished(status) && !step.isDisabled;

                return {
                    id: step.id,
                    status,
                    statusLabel: step.statusLabel,
                    description: step.description,
                    marker: step.marker ?? (
                        <StepMarker
                            number={index + 1}
                            size={size}
                            status={status}
                            icon={step.icon}
                            completedColor={completedColor}
                        />
                    ),
                    title: isClickable ? (
                        <StyledStepButton
                            {...slot('stepButton')}
                            type="button"
                            onClick={() => onStepClick(index)}
                        >
                            {step.label}
                        </StyledStepButton>
                    ) : (
                        step.label
                    ),
                };
            })}
        />
    );
});

Stepper.displayName = 'NSStepper';

export default configureStepper(Stepper);
