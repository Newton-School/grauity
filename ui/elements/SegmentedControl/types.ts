import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type SegmentedControlSlot } from './config';

export type SegmentedControlSize = 'small' | 'medium' | 'large';

export interface SegmentedControlOption {
    value: string;
    label?: React.ReactNode;
    icon?: IconValue;
    ariaLabel?: string;
    isDisabled?: boolean;
}

export interface SegmentedControlProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'onChange' | 'defaultValue' | 'children'
        >,
        SlotProps<SegmentedControlSlot> {
    options: SegmentedControlOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    name?: string;
    size?: SegmentedControlSize;
    fullWidth?: boolean;
    isDisabled?: boolean;
    ariaLabel?: string;
}
