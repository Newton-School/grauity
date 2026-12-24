import React from 'react';
import { SearchFieldProps } from 'ui/elements/SearchField/types';
import { NSSearchField } from 'ui/index';

export default {
    title: 'Elements/NSSearchField',
    component: NSSearchField,
};

const Template = (args: SearchFieldProps) => <NSSearchField {...args} />;

const defaultArgs: SearchFieldProps = {
    placeholder: 'Search projects',
    ariaLabel: 'Search projects',
    debounceDuration: 300,
    size: 'medium',
    isDisabled: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const WithShortcut = Template.bind({});
WithShortcut.args = { ...defaultArgs, shortcut: ['mod', 'K'] };

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, defaultValue: 'Website', loading: true };

export const WithValue = Template.bind({});
WithValue.args = { ...defaultArgs, defaultValue: 'Website' };

export const WithLabel = Template.bind({});
WithLabel.args = {
    ...defaultArgs,
    label: 'Projects',
    helpMessage: 'Search by name, owner or tag.',
};

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small', defaultValue: 'Website' };

export const Large = Template.bind({});
Large.args = { ...defaultArgs, size: 'large', defaultValue: 'Website' };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true, defaultValue: 'Website' };
