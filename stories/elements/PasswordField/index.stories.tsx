import React from 'react';
import { PasswordFieldProps } from 'ui/elements/PasswordField/types';
import { NSPasswordField } from 'ui/index';

export default {
    title: 'Elements/NSPasswordField',
    component: NSPasswordField,
};

const Template = (args: PasswordFieldProps) => <NSPasswordField {...args} />;

const defaultArgs: PasswordFieldProps = {
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    isRequired: false,
    isDisabled: false,
    helpMessage: '',
    errorMessage: '',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const NewPassword = Template.bind({});
NewPassword.args = {
    ...defaultArgs,
    id: 'new-password',
    autoComplete: 'new-password',
    helpMessage: 'Use at least 8 characters.',
};

export const WithStrength = Template.bind({});
WithStrength.args = {
    ...defaultArgs,
    id: 'strength-password',
    autoComplete: 'new-password',
    defaultValue: 'orbit-42',
    getStrength: (value: string) => {
        const score = [/.{8,}/, /[A-Z]/, /\d/, /[^\w]/].filter((pattern) =>
            pattern.test(value)
        ).length;
        return {
            score,
            label: ['Weak', 'Weak', 'Fair', 'Good', 'Strong'][score],
        };
    },
    requirements: [
        {
            label: '8 characters or more',
            test: (value: string) => value.length >= 8,
        },
        {
            label: 'One capital letter',
            test: (value: string) => /[A-Z]/.test(value),
        },
        { label: 'One number', test: (value: string) => /\d/.test(value) },
    ],
};

export const WithError = Template.bind({});
WithError.args = {
    ...defaultArgs,
    id: 'error-password',
    defaultValue: 'abc',
    color: 'error',
    errorMessage: 'Use at least 8 characters.',
};

export const Disabled = Template.bind({});
Disabled.args = {
    ...defaultArgs,
    id: 'disabled-password',
    defaultValue: 'secret',
    isDisabled: true,
};
