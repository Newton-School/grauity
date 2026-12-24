import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import type { AvatarGroupSlot, AvatarSlot } from './config';

export type AvatarSize =
    | 'extra-small'
    | 'small'
    | 'medium'
    | 'large'
    | 'extra-large';

export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export type AvatarShape = 'circle' | 'square';

export interface AvatarProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'>,
        SlotProps<AvatarSlot> {
    src?: string | null;
    name?: string | null;
    initials?: string;
    icon?: IconValue;
    fallbackLabel?: string;
    color?: ComponentColor | 'auto';
    shape?: AvatarShape;
    size?: AvatarSize;
    status?: AvatarStatus;
    statusLabel?: string;
}

export interface AvatarGroupProps
    extends React.HTMLAttributes<HTMLDivElement>,
        SlotProps<AvatarGroupSlot> {
    max?: number;
    size?: AvatarSize;
    ariaLabel?: string;
    renderMore?: (hiddenCount: number) => React.ReactNode;
    getMoreLabel?: (hiddenCount: number) => string;
}

export interface StyledAvatarProps {
    $size: AvatarSize;
    $shape?: AvatarShape;
}

export interface StyledAvatarStatusProps {
    $status: AvatarStatus;
}
