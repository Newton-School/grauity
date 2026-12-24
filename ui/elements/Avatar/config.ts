import { createConfigurable } from '../../config';

export type AvatarSlot = 'content' | 'image' | 'status';

export const { configure: configureAvatar, useSlot: useAvatarSlot } =
    createConfigurable<AvatarSlot>('Avatar');

export type AvatarGroupSlot = 'avatar' | 'content';

export const { configure: configureAvatarGroup, useSlot: useAvatarGroupSlot } =
    createConfigurable<AvatarGroupSlot>('AvatarGroup');
