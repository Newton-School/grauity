import React from 'react';
import ChoiceCardGroup from 'ui/elements/ChoiceCardGroup';
import { ChoiceCardGroupProps } from 'ui/elements/ChoiceCardGroup/types';
import Tag from 'ui/elements/Tag';

export default {
    title: 'Elements/ChoiceCardGroup',
    component: ChoiceCardGroup,
};

const Template = (args: ChoiceCardGroupProps) => <ChoiceCardGroup {...args} />;

const defaultArgs: ChoiceCardGroupProps = {
    label: 'How do you want to pay?',
    options: [
        {
            value: 'full',
            title: 'Pay in full',
            description: 'Pay the full fee today and save ₹5,000.',
            icon: 'currency-rupee-filled',
        },
        {
            value: 'emi',
            title: 'Monthly EMI',
            description: 'Pay in 12 months with no extra cost.',
            icon: 'calender',
            badge: (
                <Tag onButtonClick={null} shouldTruncateText={false}>
                    Popular
                </Tag>
            ),
        },
        {
            value: 'later',
            title: 'Pay after placement',
            description: 'Not available for this course.',
            icon: 'briefcase',
            isDisabled: true,
        },
    ],
    defaultValue: 'emi',
    columns: 2,
    isRequired: false,
    isDisabled: false,
    helpMessage: '',
    errorMessage: '',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Multiple = Template.bind({});
Multiple.args = {
    label: 'Which roles do you want?',
    helpMessage: 'Select all that apply.',
    multiple: true,
    columns: 3,
    defaultValue: ['frontend', 'data'],
    options: [
        { value: 'frontend', title: 'Frontend Engineer' },
        { value: 'backend', title: 'Backend Engineer' },
        { value: 'data', title: 'Data Analyst' },
        { value: 'product', title: 'Product Manager' },
    ],
};

export const OneColumn = Template.bind({});
OneColumn.args = { ...defaultArgs, columns: 1 };

export const WithError = Template.bind({});
WithError.args = {
    ...defaultArgs,
    defaultValue: undefined,
    isRequired: true,
    errorMessage: 'Select a payment plan to continue.',
};

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
