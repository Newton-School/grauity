import React, { useState } from 'react';
import { ProgressBarProps } from 'ui/elements/ProgressBar/types';
import { NSButton, NSInline, NSProgressBar, NSStack } from 'ui/index';

export default {
    title: 'Elements/NSProgressBar',
    component: NSProgressBar,
};

const Template = (args: ProgressBarProps) => (
    <div style={{ maxWidth: 400 }}>
        <NSProgressBar {...args} />
    </div>
);

export const Component = Template.bind({});

Component.args = {
    label: 'Storage',
    value: 18,
    max: 24,
    valueText: '18 of 24 GB used',
    color: 'brand',
    size: 'medium',
};

export const Indeterminate = Template.bind({});

Indeterminate.args = { label: 'Preparing your report', isIndeterminate: true };

export const Colors = () => (
    <NSStack gap="16px" style={{ maxWidth: 400 }}>
        <NSProgressBar ariaLabel="Brand" value={60} color="brand" />
        <NSProgressBar ariaLabel="Success" value={100} color="success" />
        <NSProgressBar ariaLabel="Warning" value={45} color="warning" />
        <NSProgressBar ariaLabel="Error" value={20} color="error" />
        <NSProgressBar ariaLabel="Yellow" value={35} color="yellow" />
        <NSProgressBar ariaLabel="Purple" value={75} color="purple" />
    </NSStack>
);

export const Ring = () => (
    <NSInline gap="32px">
        <NSProgressBar
            variant="ring"
            size="small"
            value={32}
            ariaLabel="Sync"
        />
        <NSProgressBar
            variant="ring"
            value={68}
            valueText="68%"
            color="purple"
            label="Storage"
        />
        <NSProgressBar
            variant="ring"
            size="large"
            value={84}
            valueText="84"
            color="success"
            label="Health score"
        />
        <NSProgressBar variant="ring" isIndeterminate ariaLabel="Loading" />
    </NSInline>
);

export const Sizes = () => (
    <NSStack gap="16px" style={{ maxWidth: 400 }}>
        <NSProgressBar ariaLabel="Small" value={60} size="small" />
        <NSProgressBar ariaLabel="Medium" value={60} size="medium" />
        <NSProgressBar ariaLabel="Large" value={60} size="large" />
    </NSStack>
);

const RADIAL_VARIANTS = ['ring', 'dial', 'gauge', 'liquid'] as const;

export const Shapes = () => (
    <NSStack gap="32px">
        <NSInline gap="32px" style={{ alignItems: 'flex-end' }}>
            <NSProgressBar
                variant="ring"
                size="large"
                value={72}
                valueText="72%"
                label="Ring"
            />
            <NSProgressBar
                variant="dial"
                value={72}
                valueText="72%"
                label="Dial"
                color="purple"
            />
            <NSProgressBar
                variant="gauge"
                value={72}
                valueText="72"
                label="Gauge"
                color="success"
            />
            <NSProgressBar
                variant="liquid"
                size="large"
                value={62}
                valueText="62%"
                label="Liquid"
            />
        </NSInline>
        <NSStack gap="24px" style={{ maxWidth: 480 }}>
            <NSProgressBar label="Bar" value={64} valueText="64%" />
            <NSProgressBar
                variant="segments"
                label="Segments"
                value={64}
                valueText="64%"
                color="purple"
            />
            <NSProgressBar
                variant="segments"
                steps={40}
                thickness={24}
                label="Fine segments"
                value={64}
                valueText="64%"
                color="success"
            />
            <NSProgressBar
                variant="wave"
                label="Wave"
                value={64}
                valueText="64%"
            />
        </NSStack>
    </NSStack>
);

export const Live = () => {
    const [value, setValue] = useState(35);
    const text = `${value}%`;

    return (
        <NSStack gap="32px" style={{ maxWidth: 640 }}>
            <NSInline>
                <NSButton
                    size="small"
                    onClick={() => setValue(Math.max(0, value - 20))}
                    variant="secondary"
                    color="neutral"
                >
                    Less
                </NSButton>
                <NSButton
                    size="small"
                    onClick={() => setValue(Math.min(100, value + 20))}
                >
                    More
                </NSButton>
                <NSButton
                    size="small"
                    onClick={() => setValue(100)}
                    color="success"
                >
                    Finish
                </NSButton>
            </NSInline>
            <NSInline gap="32px">
                {RADIAL_VARIANTS.map((variant) => (
                    <NSProgressBar
                        key={variant}
                        variant={variant}
                        value={value}
                        valueText={text}
                        ariaLabel={variant}
                    />
                ))}
            </NSInline>
            <NSProgressBar value={value} valueText={text} label="Bar" />
            <NSProgressBar
                variant="segments"
                steps={20}
                thickness={16}
                value={value}
                valueText={text}
                label="Segments"
            />
            <NSProgressBar
                variant="wave"
                size="large"
                value={value}
                valueText={text}
                label="Wave"
            />
            <NSProgressBar
                value={value}
                label="Milestones"
                milestones={[
                    { value: 25, label: 'Draft' },
                    { value: 50, label: 'Review' },
                    { value: 100, label: 'Publish', icon: 'flag' },
                ]}
            />
        </NSStack>
    );
};

const parts = [
    { id: 'photos', label: 'Photos', value: 42, valueText: '42 GB' },
    { id: 'files', label: 'Files', value: 21, valueText: '21 GB' },
    { id: 'mail', label: 'Mail', value: 12, valueText: '12 GB' },
];

export const Parts = () => (
    <NSStack gap="32px" style={{ maxWidth: 480 }}>
        <NSProgressBar
            label="Storage"
            valueText="75 of 100 GB"
            size="large"
            parts={parts}
        />
        <NSProgressBar
            variant="ring"
            size="large"
            parts={parts}
            ariaLabel="Storage"
        >
            75 GB
        </NSProgressBar>
    </NSStack>
);

export const Milestones = () => (
    <NSStack gap="32px" style={{ maxWidth: 480 }}>
        <NSProgressBar
            label="Your order"
            value={60}
            color="success"
            milestones={[
                { value: 0, label: 'Paid' },
                { value: 50, label: 'Packed' },
                { value: 100, label: 'Delivered', icon: 'home' },
            ]}
        />
        <NSProgressBar
            label="Raised"
            value={62}
            valueText="$6,200"
            goal={{ value: 80, label: 'Goal $8,000' }}
        />
        <NSProgressBar label="Video" value={30} buffer={55} valueText="1:12" />
    </NSStack>
);

const thresholds = [
    { from: 0, color: 'error' as const },
    { from: 40, color: 'warning' as const },
    { from: 70, color: 'success' as const },
];

export const Thresholds = () => (
    <NSInline gap="32px" style={{ alignItems: 'flex-end' }}>
        {[24, 55, 88].map((value) => (
            <NSProgressBar
                key={value}
                variant="gauge"
                value={value}
                valueText={`${value}`}
                thresholds={thresholds}
                label="Health"
            />
        ))}
    </NSInline>
);

export const Waiting = () => (
    <NSStack gap="32px" style={{ maxWidth: 480 }}>
        <NSInline gap="32px">
            {RADIAL_VARIANTS.map((variant) => (
                <NSProgressBar
                    key={variant}
                    variant={variant}
                    isIndeterminate
                    ariaLabel={variant}
                />
            ))}
        </NSInline>
        <NSProgressBar isIndeterminate ariaLabel="Bar" />
        <NSProgressBar
            variant="segments"
            isIndeterminate
            ariaLabel="Segments"
        />
        <NSProgressBar variant="wave" isIndeterminate ariaLabel="Wave" />
        <NSProgressBar variant="wave" value={50} isPaused label="Paused" />
    </NSStack>
);
