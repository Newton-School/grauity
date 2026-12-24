import React, { useState } from 'react';
import { StepperProps } from 'ui/elements/Stepper/types';
import { NSButton, NSStepper } from 'ui/index';

export default {
    title: 'Elements/NSStepper',
    component: NSStepper,
};

const Template = (args: StepperProps) => <NSStepper {...args} />;

const defaultArgs: StepperProps = {
    steps: [
        {
            id: 'details',
            label: 'Basic details',
            description: 'Name, email and phone',
        },
        {
            id: 'address',
            label: 'Address',
            description: 'Where we ship to',
        },
        { id: 'payment', label: 'Payment', description: 'Card or bank' },
        { id: 'review', label: 'Review', description: 'Check and submit' },
    ],
    activeStep: 1,
    orientation: 'horizontal',
    size: 'medium',
    isCompactWhenNarrow: true,
    ariaLabel: 'Checkout',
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
            id: 'address',
            label: 'Address',
            description: 'Add your postal code',
            status: 'failed',
        },
        defaultArgs.steps[2],
        defaultArgs.steps[3],
    ],
};

export const AllCompleted = Template.bind({});
AllCompleted.args = { ...defaultArgs, activeStep: 4 };

export const CustomIconsAndColor = Template.bind({});
CustomIconsAndColor.args = {
    ...defaultArgs,
    completedColor: 'brand',
    activeStep: 2,
    steps: [
        { label: 'Account', description: 'Name and email', icon: 'person' },
        { label: 'Address', description: 'Where we ship to', icon: 'map-pin' },
        { label: 'Payment', description: 'Card or bank', icon: 'currency' },
        { label: 'Done', description: 'Order receipt', icon: 'flag' },
    ],
};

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
            <NSStepper
                {...defaultArgs}
                activeStep={activeStep}
                onStepClick={setActiveStep}
            />
            <NSButton
                disabled={activeStep === 4}
                onClick={() => setActiveStep(activeStep + 1)}
            >
                Next step
            </NSButton>
        </div>
    );
};
