import React from 'react';
import NumberField from 'ui/elements/NumberField';
import { NumberFieldProps } from 'ui/elements/NumberField/types';

export default {
    title: 'Elements/NumberField',
    component: NumberField,
};

const Template = (args: NumberFieldProps) => <NumberField {...args} />;

const defaultArgs: NumberFieldProps = {
    name: 'seats',
    label: 'Seats',
    defaultValue: 2,
    min: 1,
    max: 10,
    step: 1,
    isDisabled: false,
    isReadOnly: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Empty = Template.bind({});
Empty.args = {
    ...defaultArgs,
    id: 'empty',
    defaultValue: null,
    placeholder: '0',
};

export const AtLimit = Template.bind({});
AtLimit.args = {
    ...defaultArgs,
    id: 'limit',
    defaultValue: 10,
    helpMessage: 'You can book up to 10 seats.',
};

export const WithCurrency = Template.bind({});
WithCurrency.args = {
    ...defaultArgs,
    id: 'fee',
    label: 'Fee',
    defaultValue: 25000,
    max: 100000,
    step: 500,
    adornments: { start: <span>₹</span> },
};

export const Small = Template.bind({});
Small.args = { ...defaultArgs, id: 'small', size: 'small' };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, id: 'disabled', isDisabled: true };
