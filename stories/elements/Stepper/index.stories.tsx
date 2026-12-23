import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import Stepper from 'ui/elements/Stepper';
import { StepperProps } from 'ui/elements/Stepper/types';

export default {
    title: 'Elements/Stepper',
    component: Stepper,
};

const Template = (args: StepperProps) => <Stepper {...args} />;

const defaultArgs: StepperProps = {
    steps: [
        {
            id: 'details',
            label: 'Basic details',
            description: 'Name, email and phone',
        },
        {
            id: 'education',
            label: 'Education',
            description: 'College and degree',
        },
        { id: 'resume', label: 'Resume', description: 'PDF, up to 5 MB' },
        { id: 'review', label: 'Review', description: 'Check and submit' },
    ],
    activeStep: 1,
    orientation: 'horizontal',
    size: 'medium',
    isCompactOnMobile: true,
    ariaLabel: 'Application form',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Vertical = Template.bind({});
Vertical.args = { ...defaultArgs, orientation: 'vertical' };

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small' };

export const FailedStep = Template.bind({});
FailedStep.args = {
    ...defaultArgs,
    activeStep: 2,
    steps: [
        defaultArgs.steps[0],
        {
            id: 'education',
            label: 'Education',
            description: 'Add your graduation year',
            status: 'failed',
        },
        defaultArgs.steps[2],
        defaultArgs.steps[3],
    ],
};

export const AllCompleted = Template.bind({});
AllCompleted.args = { ...defaultArgs, activeStep: 4 };

export const ClickableSteps = () => {
    const [activeStep, setActiveStep] = useState(2);

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-24px, 24px)',
            }}
        >
            <Stepper
                {...defaultArgs}
                activeStep={activeStep}
                onStepClick={setActiveStep}
            />
            <Button
                disabled={activeStep === 4}
                onClick={() => setActiveStep(activeStep + 1)}
            >
                Next step
            </Button>
        </div>
    );
};
