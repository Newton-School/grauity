import React from 'react';
import PasswordField from 'ui/elements/PasswordField';
import { PasswordFieldProps } from 'ui/elements/PasswordField/types';

export default {
    title: 'Elements/PasswordField',
    component: PasswordField,
};

const Template = (args: PasswordFieldProps) => <PasswordField {...args} />;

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
