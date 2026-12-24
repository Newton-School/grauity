import React from 'react';
import {
    ChoiceCardGroupProps,
    ChoiceCardOption,
} from 'ui/elements/ChoiceCardGroup/types';
import { NSChip, NSChoiceCardGroup } from 'ui/index';

export default {
    title: 'Elements/NSChoiceCardGroup',
    component: NSChoiceCardGroup,
};

const Template = (args: ChoiceCardGroupProps) => (
    <NSChoiceCardGroup {...args} />
);

const defaultArgs: ChoiceCardGroupProps = {
    label: 'Choose a plan',
    options: [
        {
            value: 'starter',
            title: 'Starter',
            description: 'One workspace and up to three members.',
            icon: 'person',
        },
        {
            value: 'team',
            title: 'Team',
            description: 'Unlimited workspaces, roles and shared templates.',
            icon: 'users',
            badge: <NSChip variant="purple">Popular</NSChip>,
        },
        {
            value: 'business',
            title: 'Business',
            description: 'Single sign-on, audit log and priority support.',
            icon: 'briefcase',
        },
        {
            value: 'custom',
            title: 'Custom',
            description: 'Not available in your region.',
            icon: 'gear',
            isDisabled: true,
        },
    ],
    defaultValue: 'team',
    columns: 2,
    isRequired: false,
    isDisabled: false,
    helpMessage: '',
    errorMessage: '',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Vertical = Template.bind({});
Vertical.args = {
    ...defaultArgs,
    columns: 3,
    layout: 'vertical',
    options: defaultArgs.options.slice(0, 3),
};

export const Multiple = Template.bind({});
Multiple.args = {
    label: 'Which updates do you want?',
    helpMessage: 'Select all that apply.',
    multiple: true,
    columns: 2,
    defaultValue: ['product', 'security'],
    options: [
        { value: 'product', title: 'Product news' },
        { value: 'security', title: 'Security alerts' },
        { value: 'billing', title: 'Invoices and billing' },
        { value: 'events', title: 'Events' },
    ],
};

export const LetterMarkers = Template.bind({});
LetterMarkers.args = {
    label: 'Which layout do you prefer?',
    columns: 1,
    marker: 'letter',
    defaultValue: 'board',
    options: [
        { value: 'list', title: 'List' },
        { value: 'board', title: 'Board' },
        { value: 'calendar', title: 'Calendar' },
    ],
};

export const WithResults = Template.bind({});
WithResults.args = {
    label: 'Which changes can we publish?',
    columns: 1,
    marker: 'letter',
    multiple: true,
    isReadOnly: true,
    defaultValue: ['header', 'footer'],
    options: [
        {
            value: 'header',
            title: 'Header',
            status: 'success',
            statusLabel: 'Approved',
        },
        {
            value: 'footer',
            title: 'Footer',
            description: 'Two links do not work.',
            status: 'error',
            statusLabel: 'Rejected',
        },
        {
            value: 'pricing',
            title: 'Pricing table',
            status: 'warning',
            statusLabel: 'Needs review',
        },
        { value: 'blog', title: 'Blog' },
    ],
};

export const CustomContent = Template.bind({});
CustomContent.args = {
    label: 'Accent colour',
    columns: 3,
    marker: 'none',
    defaultValue: 'brand',
    options: [
        { value: 'brand', title: 'Ocean' },
        { value: 'purple', title: 'Iris' },
        { value: 'success', title: 'Forest' },
    ],
    renderOption: (option: ChoiceCardOption) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
                style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: `var(--bg-emphasis-${option.value}-default)`,
                }}
            />
            {option.title}
        </span>
    ),
};

export const WithError = Template.bind({});
WithError.args = {
    ...defaultArgs,
    defaultValue: undefined,
    isRequired: true,
    errorMessage: 'Select a plan to continue.',
};

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
