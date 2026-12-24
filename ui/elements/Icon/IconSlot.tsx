import React from 'react';

import DrawnMark from './DrawnMark';
import Icon from './Icon';
import { IconSlotProps } from './types';

const DRAWN_ICONS = {
    check: 'check',
    close: 'close',
    remove: 'minus',
} as const;

const IconSlot = ({ icon, isDrawn = false, ...rest }: IconSlotProps) => {
    if (!icon) {
        return null;
    }
    if (typeof icon !== 'string') {
        return icon;
    }
    const mark = isDrawn && DRAWN_ICONS[icon as keyof typeof DRAWN_ICONS];
    return mark ? (
        <DrawnMark name={mark} size={Number(rest.size ?? 16)} />
    ) : (
        <Icon {...rest} name={icon} />
    );
};

export default IconSlot;
