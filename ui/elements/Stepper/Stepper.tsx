import React, { forwardRef } from 'react';

import { useMediaQuery } from '../../../hooks';
import { BREAKPOINTS } from '../../foundations';
import Timeline from '../Timeline';
import StepMarker from './StepMarker';
import { StyledStepButton } from './Stepper.styles';
import StepperCompact from './StepperCompact';
import { StepperProps } from './types';
import { getStepStatus, isStepFinished } from './utils';

const MOBILE_QUERY = `(max-width: ${BREAKPOINTS.mobile}px)`;

const Stepper = forwardRef<HTMLDivElement, StepperProps>((props, ref) => {
    const {
        steps,
        activeStep = 0,
        onStepClick,
        orientation = 'horizontal',
        size = 'medium',
        isCompactOnMobile = true,
        ariaLabel = 'Progress',
        ...rest
    } = props;
    const isMobile = useMediaQuery(MOBILE_QUERY);

    if (!steps?.length) {
        return null;
    }

    if (isMobile && isCompactOnMobile) {
        const index = Math.min(Math.max(activeStep, 0), steps.length - 1);

        return (
            <div role="group" aria-label={ariaLabel} {...rest} ref={ref}>
                <StepperCompact
                    step={steps[index]}
                    status={getStepStatus(steps[index], index, activeStep)}
                    number={index + 1}
                    count={steps.length}
                />
            </div>
        );
    }

    return (
        <Timeline
            {...rest}
            ref={ref}
            orientation={orientation}
            size={size}
            ariaLabel={ariaLabel}
            items={steps.map((step, index) => {
                const status = getStepStatus(step, index, activeStep);
                const isClickable =
                    onStepClick && isStepFinished(status) && !step.isDisabled;

                return {
                    id: step.id,
                    status,
                    description: step.description,
                    marker: (
                        <StepMarker
                            number={index + 1}
                            size={size}
                            status={status}
                        />
                    ),
                    title: isClickable ? (
                        <StyledStepButton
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

Stepper.displayName = 'Stepper';

export default Stepper;
