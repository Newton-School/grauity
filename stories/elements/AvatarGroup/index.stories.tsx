import React from 'react';
import { AvatarGroupProps } from 'ui/elements/Avatar/types';
import { NSAvatar, NSAvatarGroup } from 'ui/index';

export default {
    title: 'Elements/NSAvatarGroup',
    component: NSAvatarGroup,
};

export const Component = (args: AvatarGroupProps) => (
    <NSAvatarGroup {...args}>
        <NSAvatar name="Maya Lopez" src="https://i.pravatar.cc/160?img=47" />
        <NSAvatar name="Omar Haddad" />
        <NSAvatar name="Ines Berg" />
        <NSAvatar name="Theo Park" />
        <NSAvatar name="Kofi Mensah" />
    </NSAvatarGroup>
);

Component.args = {
    max: 3,
    size: 'medium',
    ariaLabel: 'Members of this project',
};
