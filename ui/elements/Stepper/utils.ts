import { StepperStep, StepStatus } from './types';

export const getStepStatus = (
    step: StepperStep,
    index: number,
    activeStep: number
): StepStatus => {
    if (step.status) {
        return step.status;
    }
    if (index === activeStep) {
        return 'current';
    }
    return index < activeStep ? 'completed' : 'pending';
};

export const isStepFinished = (status: StepStatus): boolean =>
    status === 'completed' || status === 'failed';
