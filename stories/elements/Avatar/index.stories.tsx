import React from 'react';
import { AvatarProps } from 'ui/elements/Avatar/types';
import { NSAvatar, NSInline } from 'ui/index';

export default {
    title: 'Elements/NSAvatar',
    component: NSAvatar,
};

const PHOTO = 'https://i.pravatar.cc/160?img=47';

const Template = (args: AvatarProps) => <NSAvatar {...args} />;

export const Component = Template.bind({});

Component.args = { name: 'Maya Lopez', src: PHOTO, size: 'large' };

export const Fallbacks = () => (
    <NSInline gap="16px">
        <NSAvatar name="Maya Lopez" src={PHOTO} />
        <NSAvatar name="Maya Lopez" src="/missing.png" />
        <NSAvatar />
    </NSInline>
);

export const Sizes = () => (
    <NSInline gap="16px">
        <NSAvatar name="Maya Lopez" size="extra-small" />
        <NSAvatar name="Maya Lopez" size="small" />
        <NSAvatar name="Maya Lopez" size="medium" />
        <NSAvatar name="Maya Lopez" size="large" />
        <NSAvatar name="Maya Lopez" size="extra-large" />
    </NSInline>
);

export const ColorsAndShapes = () => (
    <NSInline gap="16px">
        <NSAvatar name="Maya Lopez" shape="square" size="large" />
        <NSAvatar
            name="Acme Studio"
            shape="square"
            size="large"
            color="brand"
        />
        <NSAvatar
            name="Team"
            icon="users"
            initials=""
            size="large"
            color="purple"
        />
        <NSAvatar name="Omar Haddad" color="neutral" size="large" />
    </NSInline>
);

export const Status = () => (
    <NSInline gap="16px">
        <NSAvatar name="Maya Lopez" size="large" status="online" />
        <NSAvatar name="Omar Haddad" size="large" status="away" />
        <NSAvatar
            name="Ines Berg"
            size="large"
            status="busy"
            statusLabel="In a meeting"
        />
        <NSAvatar name="Theo Park" size="large" status="offline" />
    </NSInline>
);
