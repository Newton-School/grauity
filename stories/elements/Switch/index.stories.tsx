import React, { useState } from 'react';
import { SwitchProps } from 'ui/elements/Switch/types';
import { NSStack, NSSwitch } from 'ui/index';

export default {
    title: 'Elements/NSSwitch',
    component: NSSwitch,
};

const Template = (args: SwitchProps) => <NSSwitch {...args} />;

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
        <NSSwitch
            label={isChecked ? 'The form is open' : 'The form is closed'}
            isChecked={isChecked}
            onChange={setIsChecked}
        />
    );
};

export const LabelOnTheLeft = () => (
    <NSStack gap="16px" style={{ maxWidth: 320 }}>
        <NSSwitch label="Weekly summary" labelPosition="left" defaultChecked />
        <NSSwitch label="Product news" labelPosition="left" />
    </NSStack>
);

export const WithIcons = () => (
    <NSStack gap="16px">
        <NSSwitch
            size="large"
            label="Dark mode"
            checkedIcon="moon"
            uncheckedIcon="sun"
            defaultChecked
        />
        <NSSwitch
            size="large"
            label="Public link"
            checkedIcon="check"
            uncheckedIcon="close"
        />
    </NSStack>
);

export const Sizes = () => (
    <NSStack gap="16px">
        <NSSwitch size="small" label="Small" defaultChecked />
        <NSSwitch size="medium" label="Medium" defaultChecked />
        <NSSwitch size="large" label="Large" defaultChecked />
    </NSStack>
);

export const States = () => (
    <NSStack gap="16px">
        <NSSwitch label="Off" />
        <NSSwitch label="On" defaultChecked />
        <NSSwitch label="Loading" loading defaultChecked size="large" />
        <NSSwitch label="Disabled off" isDisabled />
        <NSSwitch label="Disabled on" isDisabled defaultChecked />
    </NSStack>
);
