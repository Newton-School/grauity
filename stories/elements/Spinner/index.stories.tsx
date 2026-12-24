import React from 'react';
import { SpinnerProps } from 'ui/elements/Spinner/types';
import { NSInline, NSSpinner } from 'ui/index';

export default {
    title: 'Elements/NSSpinner',
    component: NSSpinner,
};

const Template = (args: SpinnerProps) => <NSSpinner {...args} />;

export const Component = Template.bind({});

Component.args = { size: 'medium', label: 'Loading tasks' };

export const Sizes = () => (
    <NSInline gap="24px">
        <NSSpinner size="small" />
        <NSSpinner size="medium" />
        <NSSpinner size="large" />
    </NSInline>
);

export const Colors = () => (
    <NSInline gap="24px">
        <NSSpinner color="var(--bg-emphasis-success-default, #009965)" />
        <NSSpinner color="var(--bg-emphasis-error-default, #d22d3a)" />
        <NSSpinner color="var(--text-emphasis-secondary-default, #5b6271)" />
    </NSInline>
);
