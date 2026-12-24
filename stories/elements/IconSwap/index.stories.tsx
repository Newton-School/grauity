import React, { useState } from 'react';
import { IconSwapProps } from 'ui/elements/IconSwap';
import { NSIconButton, NSIconSwap, NSInline } from 'ui/index';

export default {
    title: 'Elements/NSIconSwap',
    component: NSIconSwap,
};

const Template = (args: IconSwapProps) => <NSIconSwap {...args} />;

export const Component = Template.bind({});
Component.args = {
    icon: 'bookmark',
    size: '32',
    color: 'var(--text-emphasis-primary-default, #16191d)',
};

const PAIRS = [
    ['Save', 'bookmark', 'bookmark-filled'],
    ['Like', 'heart', 'heart-filled'],
    ['Mute', 'mic', 'micmute'],
    ['Theme', 'sun', 'moon'],
    ['Lock', 'lock-open', 'lock'],
] as const;

const SwapButton = ({ label, from, to }: any) => {
    const [isOn, setIsOn] = useState(false);
    return (
        <NSIconButton
            variant="secondary"
            color="neutral"
            size="large"
            ariaLabel={label}
            aria-pressed={isOn}
            icon={<NSIconSwap icon={isOn ? to : from} />}
            onClick={() => setIsOn(!isOn)}
        />
    );
};

export const Pairs = () => (
    <NSInline gap="12px">
        {PAIRS.map(([label, from, to]) => (
            <SwapButton key={label} label={label} from={from} to={to} />
        ))}
    </NSInline>
);
