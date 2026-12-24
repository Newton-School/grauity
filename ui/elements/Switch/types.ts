import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type SwitchSlot } from './config';

export type SwitchSize = 'small' | 'medium' | 'large';

export type SwitchLabelPosition = 'left' | 'right';

export interface SwitchProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'children' | 'onChange' | 'defaultChecked'
        >,
        SlotProps<SwitchSlot> {
    name?: string;
    value?: string;
    label?: React.ReactNode;
    labelPosition?: SwitchLabelPosition;
    helpMessage?: React.ReactNode;
    size?: SwitchSize;
    isChecked?: boolean;
    defaultChecked?: boolean;
    isDisabled?: boolean;
    loading?: boolean;
    checkedIcon?: IconValue;
    uncheckedIcon?: IconValue;
    onChange?: (isChecked: boolean) => void;
    ariaLabel?: string;
}

export interface StyledSwitchControlProps {
    $size: SwitchSize;
}

export interface StyledSwitchRowProps {
    $labelPosition: SwitchLabelPosition;
}

export interface StyledSwitchLabelProps {
    $isDisabled: boolean;
}
