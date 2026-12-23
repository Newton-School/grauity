import React from 'react';
import Button from 'ui/elements/Button';
import EmptyState from 'ui/elements/EmptyState';
import { EmptyStateProps } from 'ui/elements/EmptyState/types';

export default {
    title: 'Elements/EmptyState',
    component: EmptyState,
};

const Template = (args: EmptyStateProps) => <EmptyState {...args} />;

export const Component = Template.bind({});

Component.args = {
    title: 'No assignments yet',
    description: 'Your mentor adds assignments after the first class.',
};

export const Error = Template.bind({});

Error.args = {
    variant: 'error',
    title: 'We could not load your assignments',
    description: 'Check your connection and try again.',
    actions: <Button variant="secondary">Try again</Button>,
};

export const Search = Template.bind({});

Search.args = {
    variant: 'search',
    title: 'No students match "Arshiya"',
    description: 'Check the spelling or remove a filter.',
    actions: <Button variant="tertiary">Clear filters</Button>,
};

export const Small = Template.bind({});

Small.args = {
    size: 'small',
    icon: 'bell',
    title: 'No notifications',
    description: 'New alerts show here.',
};
