import React from 'react';
import { EmptyStateProps } from 'ui/elements/EmptyState/types';
import { NSButton, NSEmptyState } from 'ui/index';

export default {
    title: 'Elements/NSEmptyState',
    component: NSEmptyState,
};

const Template = (args: EmptyStateProps) => <NSEmptyState {...args} />;

export const Component = Template.bind({});

Component.args = {
    title: 'No projects yet',
    description: 'Create a project to plan work and share it with your team.',
    actions: <NSButton icon="plus">New project</NSButton>,
};

export const Error = Template.bind({});

Error.args = {
    variant: 'error',
    title: 'We could not load your projects',
    description: 'Check your connection and try again.',
    actions: <NSButton variant="secondary">Try again</NSButton>,
};

export const Search = Template.bind({});

Search.args = {
    variant: 'search',
    title: 'No results for "roadmap"',
    description: 'Check the spelling or remove a filter.',
    actions: <NSButton variant="tertiary">Clear filters</NSButton>,
};

export const CustomIconAndColor = Template.bind({});

CustomIconAndColor.args = {
    icon: 'bell-filled',
    color: 'yellow',
    title: 'You are up to date',
    description: 'We tell you when something needs your attention.',
};

export const CustomIllustration = Template.bind({});

CustomIllustration.args = {
    illustration: (
        <svg width="160" height="96" viewBox="0 0 160 96" aria-hidden="true">
            <rect
                x="28"
                y="8"
                width="104"
                height="72"
                rx="10"
                fill="var(--bg-subtle-purple-default, #f5e5ff)"
            />
            <path
                d="M44 60l20-22 16 14 14-18 22 26"
                fill="none"
                stroke="var(--bg-emphasis-purple-default, #6138d3)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    title: 'No reports yet',
    description: 'Your first report shows here after one week.',
};

export const Small = Template.bind({});

Small.args = {
    size: 'small',
    icon: 'bell',
    title: 'No notifications',
    description: 'New alerts show here.',
};

export const WithoutParallax = Template.bind({});

WithoutParallax.args = {
    ...Component.args,
    shouldFollowPointer: false,
};
