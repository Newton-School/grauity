import React from 'react';
import RangeInput, { RangeInputProps } from 'ui/elements/RangeInput';

export default {
    title: 'Elements/RangeInput',
    component: RangeInput,
};

const Template = (args: RangeInputProps) => <RangeInput {...args} />;

const defaultArgs: RangeInputProps = {
    minValue: 0,
    maxValue: 100,
    step: 1,
    value: {
        min: 0,
        max: 100,
    },
    onChange: () => {},
    width: '100%',
};

export const Component = Template.bind({});

Component.args = {
    ...defaultArgs,
};

export const Single = Template.bind({});

Single.args = {
    ...defaultArgs,
    mode: 'single',
    value: { min: 0, max: 40 },
    ariaLabel: 'Volume',
};

export const WithFormattedValue = Template.bind({});

WithFormattedValue.args = {
    ...defaultArgs,
    value: { min: 20, max: 60 },
    formatValue: (value: number) => `${value} km`,
    ariaLabel: 'Distance',
};

export const Disabled = Template.bind({});

Disabled.args = {
    ...defaultArgs,
    value: { min: 20, max: 60 },
    isDisabled: true,
};
