import React from 'react';

import { grauityIconName } from '../../core';

export type SegmentedControlSize = 'small' | 'medium' | 'large';

export interface SegmentedControlOption {
    value: string;
    label?: React.ReactNode;
    icon?: grauityIconName;
    ariaLabel?: string;
    isDisabled?: boolean;
}

export interface SegmentedControlProps
    extends Omit<
        React.HTMLAttributes<HTMLDivElement>,
        'onChange' | 'defaultValue' | 'children'
    > {
    options: SegmentedControlOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    name?: string;
    size?: SegmentedControlSize;
    isFullWidth?: boolean;
    isDisabled?: boolean;
    ariaLabel?: string;
}
