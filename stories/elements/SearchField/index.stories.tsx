import React from 'react';
import SearchField from 'ui/elements/SearchField';
import { SearchFieldProps } from 'ui/elements/SearchField/types';

export default {
    title: 'Elements/SearchField',
    component: SearchField,
};

const Template = (args: SearchFieldProps) => <SearchField {...args} />;

const defaultArgs: SearchFieldProps = {
    placeholder: 'Search students',
    ariaLabel: 'Search students',
    debounceDuration: 300,
    size: 'medium',
    isDisabled: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const WithValue = Template.bind({});
WithValue.args = { ...defaultArgs, defaultValue: 'Asha' };

export const WithLabel = Template.bind({});
WithLabel.args = {
    ...defaultArgs,
    label: 'Students',
    helpMessage: 'Search by name, email or phone.',
};

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small', defaultValue: 'Asha' };

export const Large = Template.bind({});
Large.args = { ...defaultArgs, size: 'large', defaultValue: 'Asha' };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true, defaultValue: 'Asha' };
