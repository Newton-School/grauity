import React from 'react';

import { grauityIconSizeName } from '../../core';
import { IconValue } from '../Icon';

export interface IconSwapProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'> {
    icon: IconValue;
    swapKey?: string | number;
    size?: grauityIconSizeName;
    color?: string;
    isDrawn?: boolean;
}
