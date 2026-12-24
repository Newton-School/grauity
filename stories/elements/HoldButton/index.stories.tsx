import React from 'react';
import { HoldButtonProps } from 'ui/elements/HoldButton/types';
import { NSHoldButton, NSInline } from 'ui/index';

export default {
    title: 'Elements/NSHoldButton',
    component: NSHoldButton,
};

const Template = (args: HoldButtonProps) => <NSHoldButton {...args} />;

export const Component = Template.bind({});

Component.args = {
    children: 'Hold to delete',
    icon: 'bin',
    color: 'error',
    onConfirm: () => {},
};

export const Variants = () => (
    <NSInline gap="12px">
        <NSHoldButton icon="bin" color="error" onConfirm={() => {}}>
            Hold to delete
        </NSHoldButton>
        <NSHoldButton
            icon="bin"
            color="error"
            variant="secondary"
            onConfirm={() => {}}
        >
            Hold to delete
        </NSHoldButton>
        <NSHoldButton
            color="neutral"
            variant="secondary"
            holdDuration={2000}
            onConfirm={() => {}}
        >
            Hold for two seconds
        </NSHoldButton>
        <NSHoldButton
            icon="arrow-up"
            color="success"
            size="large"
            onConfirm={() => {}}
        >
            Hold to publish
        </NSHoldButton>
    </NSInline>
);
