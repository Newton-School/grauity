import React from 'react';
import { AvatarProps } from 'ui/elements/Avatar/types';
import { NSAvatar } from 'ui/index';

export default {
    title: 'Elements/NSAvatar',
    component: NSAvatar,
};

const PHOTO = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#94c4ff"/><circle cx="40" cy="32" r="14" fill="#003270"/><path d="M12 80a28 28 0 0 1 56 0z" fill="#003270"/></svg>'
)}`;

const Template = (args: AvatarProps) => <NSAvatar {...args} />;

export const Component = Template.bind({});

Component.args = { name: 'Maya Lopez', src: PHOTO, size: 'large' };

export const Fallbacks = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 16,
        }}
    >
        <NSAvatar name="Maya Lopez" src={PHOTO} />
        <NSAvatar name="Maya Lopez" src="/missing.png" />
        <NSAvatar />
    </div>
);

export const Sizes = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 16,
        }}
    >
        <NSAvatar name="Maya Lopez" size="extra-small" />
        <NSAvatar name="Maya Lopez" size="small" />
        <NSAvatar name="Maya Lopez" size="medium" />
        <NSAvatar name="Maya Lopez" size="large" />
        <NSAvatar name="Maya Lopez" size="extra-large" />
    </div>
);

export const ColorsAndShapes = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 16,
        }}
    >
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
    </div>
);

export const Status = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 16,
        }}
    >
        <NSAvatar name="Maya Lopez" size="large" status="online" />
        <NSAvatar name="Omar Haddad" size="large" status="away" />
        <NSAvatar
            name="Ines Berg"
            size="large"
            status="busy"
            statusLabel="In a meeting"
        />
        <NSAvatar name="Theo Park" size="large" status="offline" />
    </div>
);
