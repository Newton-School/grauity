import { grauityIconSizeName } from '../../core';
import { AvatarSize, AvatarStatus } from './types';

export const AVATAR_SIZE_MAPPING: Record<
    AvatarSize,
    { diameter: string; fontSize: string; iconSize: grauityIconSizeName }
> = {
    'extra-small': { diameter: '24px', fontSize: '10px', iconSize: '14' },
    small: { diameter: '32px', fontSize: '12px', iconSize: '16' },
    medium: { diameter: '40px', fontSize: '14px', iconSize: '20' },
    large: { diameter: '56px', fontSize: '20px', iconSize: '28' },
    'extra-large': { diameter: '80px', fontSize: '28px', iconSize: '40' },
};

export const AVATAR_STATUS_LABEL_MAPPING: Record<AvatarStatus, string> = {
    online: 'Online',
    away: 'Away',
    busy: 'Busy',
    offline: 'Offline',
};
