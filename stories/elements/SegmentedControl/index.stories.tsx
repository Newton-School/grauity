import React from 'react';
import SegmentedControl from 'ui/elements/SegmentedControl';
import { SegmentedControlProps } from 'ui/elements/SegmentedControl/types';

export default {
    title: 'Elements/SegmentedControl',
    component: SegmentedControl,
};

const Template = (args: SegmentedControlProps) => (
    <SegmentedControl {...args} />
);

const defaultArgs: SegmentedControlProps = {
    options: [
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
    ],
    defaultValue: 'week',
    size: 'medium',
    isFullWidth: false,
    isDisabled: false,
    ariaLabel: 'Calendar view',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small' };

export const Large = Template.bind({});
Large.args = { ...defaultArgs, size: 'large' };

export const WithIcons = Template.bind({});
WithIcons.args = {
    ...defaultArgs,
    ariaLabel: 'Appearance',
    defaultValue: 'list',
    options: [
        { value: 'list', label: 'List', icon: 'list' },
        { value: 'calendar', label: 'Calendar', icon: 'calender' },
    ],
};

export const IconsOnly = Template.bind({});
IconsOnly.args = {
    ...defaultArgs,
    ariaLabel: 'Layout',
    defaultValue: 'list',
    options: [
        { value: 'list', icon: 'list', ariaLabel: 'List' },
        { value: 'calendar', icon: 'calender', ariaLabel: 'Calendar' },
    ],
};

export const FullWidth = Template.bind({});
FullWidth.args = { ...defaultArgs, isFullWidth: true };

export const DisabledOption = Template.bind({});
DisabledOption.args = {
    ...defaultArgs,
    options: [
        { value: 'day', label: 'Day', isDisabled: true },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
    ],
};

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
