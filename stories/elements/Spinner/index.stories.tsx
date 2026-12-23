import React from 'react';
import { Inline } from 'ui/elements/Layout';
import Spinner from 'ui/elements/Spinner';
import { SpinnerProps } from 'ui/elements/Spinner/types';

export default {
    title: 'Elements/Spinner',
    component: Spinner,
};

const Template = (args: SpinnerProps) => <Spinner {...args} />;

export const Component = Template.bind({});

Component.args = { size: 'medium', label: 'Loading assignments' };

export const Sizes = () => (
    <Inline gap="24px">
        <Spinner size="small" />
        <Spinner size="medium" />
        <Spinner size="large" />
    </Inline>
);

export const Colors = () => (
    <Inline gap="24px">
        <Spinner color="var(--bg-emphasis-success-default, #009965)" />
        <Spinner color="var(--bg-emphasis-error-default, #d22d3a)" />
        <Spinner color="var(--text-emphasis-secondary-default, #5b6271)" />
    </Inline>
);
