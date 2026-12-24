import React, { useState } from 'react';
import { HoldButtonProps } from 'ui/elements/HoldButton/types';
import { NSHoldButton, NSTypography } from 'ui/index';

export default {
    title: 'Elements/NSHoldButton',
    component: NSHoldButton,
};

const Template = (args: HoldButtonProps) => <NSHoldButton {...args} />;

export const Component = Template.bind({});

Component.args = {
    children: 'Hold to delete',
    holdingText: 'Keep holding',
    icon: 'bin',
    color: 'error',
    onConfirm: () => {},
};

export const Variants = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 12,
        }}
    >
        <NSHoldButton onConfirm={() => {}}>Hold to approve</NSHoldButton>
        <NSHoldButton icon="bin" color="error" onConfirm={() => {}}>
            Hold to delete
        </NSHoldButton>
        <NSHoldButton color="neutral" onConfirm={() => {}}>
            Hold to stop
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
            color="success"
            size="large"
            holdDuration={2000}
            onConfirm={() => {}}
        >
            Hold for two seconds
        </NSHoldButton>
        <NSHoldButton disabled onConfirm={() => {}}>
            Hold to approve
        </NSHoldButton>
    </div>
);

export const WithLoading = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [count, setCount] = useState(0);

    const handleConfirm = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setCount((current) => current + 1);
        }, 1200);
    };

    return (
        <div style={{ display: 'grid', gap: 12, width: 320 }}>
            <NSHoldButton
                fullWidth
                size="large"
                holdingText="Keep holding"
                loading={isLoading}
                onConfirm={handleConfirm}
            >
                Hold to approve
            </NSHoldButton>
            <NSTypography variant="paragraph-md-p2">
                {`Approved: ${count}`}
            </NSTypography>
        </div>
    );
};
