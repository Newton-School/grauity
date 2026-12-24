import { createSlots } from '../../slots';

export type AvatarSlot = 'content' | 'image' | 'status';

export const { withSlots: withAvatarSlots, useSlot: useAvatarSlot } =
    createSlots<AvatarSlot>('Avatar');

export type AvatarGroupSlot = 'avatar' | 'content';

export const { withSlots: withAvatarGroupSlots, useSlot: useAvatarGroupSlot } =
    createSlots<AvatarGroupSlot>('AvatarGroup');
