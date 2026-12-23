import React from 'react';

export type AvatarSize =
    | 'extra-small'
    | 'small'
    | 'medium'
    | 'large'
    | 'extra-large';

export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export interface AvatarProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
    src?: string | null;
    name?: string | null;
    size?: AvatarSize;
    status?: AvatarStatus;
    statusLabel?: string;
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    max?: number;
    size?: AvatarSize;
    ariaLabel?: string;
}

export interface StyledAvatarProps {
    $size: AvatarSize;
}

export interface StyledAvatarStatusProps {
    $status: AvatarStatus;
}
