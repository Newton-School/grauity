import React from 'react';
import { Stack } from 'ui/elements/Layout';
import ProgressBar from 'ui/elements/ProgressBar';
import { ProgressBarProps } from 'ui/elements/ProgressBar/types';

export default {
    title: 'Elements/ProgressBar',
    component: ProgressBar,
};

const Template = (args: ProgressBarProps) => (
    <div style={{ maxWidth: 400 }}>
        <ProgressBar {...args} />
    </div>
);

export const Component = Template.bind({});

Component.args = {
    label: 'Course progress',
    value: 18,
    max: 24,
    valueText: '18 of 24 lectures',
    color: 'brand',
    size: 'medium',
};

export const Indeterminate = Template.bind({});

Indeterminate.args = { label: 'Preparing your report', isIndeterminate: true };

export const Colors = () => (
    <Stack gap="16px" style={{ maxWidth: 400 }}>
        <ProgressBar ariaLabel="Brand" value={60} color="brand" />
        <ProgressBar ariaLabel="Success" value={100} color="success" />
        <ProgressBar ariaLabel="Warning" value={45} color="warning" />
        <ProgressBar ariaLabel="Error" value={20} color="error" />
        <ProgressBar ariaLabel="Yellow" value={35} color="yellow" />
        <ProgressBar ariaLabel="Purple" value={75} color="purple" />
    </Stack>
);

export const Sizes = () => (
    <Stack gap="16px" style={{ maxWidth: 400 }}>
        <ProgressBar ariaLabel="Small" value={60} size="small" />
        <ProgressBar ariaLabel="Medium" value={60} size="medium" />
        <ProgressBar ariaLabel="Large" value={60} size="large" />
    </Stack>
);
