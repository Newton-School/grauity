/* eslint-disable no-console */
import React from 'react';
import OtpInputField from 'ui/elements/Form/OtpInputField';
import { OtpInputFieldProps } from 'ui/elements/Form/OtpInputField/types';

export default {
    title: 'Elements/Form/OtpInputField',
    component: OtpInputField,
};

const Template = (args: OtpInputFieldProps) => <OtpInputField {...args} />;

const defaultArgs: OtpInputFieldProps = {
    value: '',
    length: 4,
    onChange: (e) => {
        console.log('onChange', e);
    },
    onBlur: (e) => {
        console.log('onBlur', e);
    },
    style: {},
    name: 'otp',
    isOtpCorrect: false,
    isOtpWrong: false,
    isDisabled: false,
    errorMessage: 'Wrong OTP. Please try again',
    successMessage: 'OTP is correct',
    label: 'Enter OTP',
};

export const Component = Template.bind({});

Component.args = {
    ...defaultArgs,
};

export const Alphanumeric = Template.bind({});

Alphanumeric.args = {
    ...defaultArgs,
    length: 6,
    type: 'alphanumeric',
    label: 'Enter invite code',
};

export const Fluid = Template.bind({});

Fluid.args = {
    ...defaultArgs,
    length: 6,
    fullWidth: true,
};
