import React, { useState } from 'react';
import { AnimatedNumberProps } from 'ui/elements/AnimatedNumber';
import { NSAnimatedNumber, NSButton, NSInline, NSStack } from 'ui/index';

const STYLE = {
    fontFamily: 'var(--font-family)',
    fontSize: 48,
    fontWeight: 650,
    letterSpacing: '-0.03em',
    color: 'var(--text-emphasis-primary-default)',
};

export default {
    title: 'Elements/NSAnimatedNumber',
    component: NSAnimatedNumber,
};

const Template = (args: AnimatedNumberProps) => (
    <NSAnimatedNumber {...args} style={STYLE} />
);

export const Component = Template.bind({});
Component.args = { value: 48210, prefix: '$', duration: 600, stagger: 30 };

const VALUES = [48210, 51894, 9760, 120455];

export const Changing = () => {
    const [index, setIndex] = useState(0);
    const value = VALUES[index % VALUES.length];
    return (
        <NSStack gap="16px">
            <NSAnimatedNumber
                value={value}
                format={{ style: 'currency', currency: 'USD' }}
                style={STYLE}
            />
            <NSInline>
                <NSButton onClick={() => setIndex(index + 1)}>
                    Next value
                </NSButton>
            </NSInline>
        </NSStack>
    );
};

export const RollsInAtFirst = () => (
    <NSAnimatedNumber value="98.6%" shouldAnimateOnMount style={STYLE} />
);
