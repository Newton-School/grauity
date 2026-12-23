import React from 'react';
import Avatar, { AvatarGroup } from 'ui/elements/Avatar';
import { AvatarGroupProps, AvatarProps } from 'ui/elements/Avatar/types';
import { Inline } from 'ui/elements/Layout';

export default {
    title: 'Elements/Avatar',
    component: Avatar,
};

const PHOTO = 'https://i.pravatar.cc/160?img=47';

const Template = (args: AvatarProps) => <Avatar {...args} />;

export const Component = Template.bind({});

Component.args = { name: 'Arshiya Nanda', src: PHOTO, size: 'large' };

export const Fallbacks = () => (
    <Inline gap="16px">
        <Avatar name="Arshiya Nanda" src={PHOTO} />
        <Avatar name="Arshiya Nanda" src="/missing.png" />
        <Avatar />
    </Inline>
);

export const Sizes = () => (
    <Inline gap="16px">
        <Avatar name="Arshiya Nanda" size="extra-small" />
        <Avatar name="Arshiya Nanda" size="small" />
        <Avatar name="Arshiya Nanda" size="medium" />
        <Avatar name="Arshiya Nanda" size="large" />
        <Avatar name="Arshiya Nanda" size="extra-large" />
    </Inline>
);

export const Status = () => (
    <Inline gap="16px">
        <Avatar name="Arshiya Nanda" size="large" status="online" />
        <Avatar name="Bilal Khan" size="large" status="away" />
        <Avatar
            name="Chen Li"
            size="large"
            status="busy"
            statusLabel="In class"
        />
        <Avatar name="Dev Shah" size="large" status="offline" />
    </Inline>
);

export const Group = (args: AvatarGroupProps) => (
    <AvatarGroup {...args}>
        <Avatar name="Arshiya Nanda" src={PHOTO} />
        <Avatar name="Bilal Khan" />
        <Avatar name="Chen Li" />
        <Avatar name="Dev Shah" />
        <Avatar name="Esha Patel" />
    </AvatarGroup>
);

Group.args = { max: 3, size: 'medium', ariaLabel: 'Mentors of this batch' };
