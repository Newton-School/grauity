import React, { useState } from 'react';
import { Stack } from 'ui/elements/Layout';
import Switch from 'ui/elements/Switch';
import { SwitchProps } from 'ui/elements/Switch/types';

export default {
    title: 'Elements/Switch',
    component: Switch,
};

const Template = (args: SwitchProps) => <Switch {...args} />;

export const Component = Template.bind({});

Component.args = {
    name: 'email-alerts',
    label: 'Email alerts',
    helpMessage: 'We send one mail each day',
    size: 'medium',
};

export const Controlled = () => {
    const [isChecked, setIsChecked] = useState(true);

    return (
        <Switch
            label={isChecked ? 'Attendance is open' : 'Attendance is closed'}
            isChecked={isChecked}
            onChange={setIsChecked}
        />
    );
};

export const LabelOnTheLeft = () => (
    <Stack gap="16px" style={{ maxWidth: 320 }}>
        <Switch label="Class reminders" labelPosition="left" defaultChecked />
        <Switch label="Contest results" labelPosition="left" />
    </Stack>
);

export const Sizes = () => (
    <Stack gap="16px">
        <Switch size="small" label="Small" defaultChecked />
        <Switch size="medium" label="Medium" defaultChecked />
        <Switch size="large" label="Large" defaultChecked />
    </Stack>
);

export const States = () => (
    <Stack gap="16px">
        <Switch label="Off" />
        <Switch label="On" defaultChecked />
        <Switch label="Loading" isLoading defaultChecked size="large" />
        <Switch label="Disabled off" isDisabled />
        <Switch label="Disabled on" isDisabled defaultChecked />
    </Stack>
);
