import React from 'react';

export type SwitchSize = 'small' | 'medium' | 'large';

export type SwitchLabelPosition = 'left' | 'right';

export interface SwitchProps
    extends Omit<
        React.HTMLAttributes<HTMLDivElement>,
        'children' | 'onChange' | 'defaultChecked'
    > {
    name?: string;
    value?: string;
    label?: React.ReactNode;
    labelPosition?: SwitchLabelPosition;
    helpMessage?: React.ReactNode;
    size?: SwitchSize;
    isChecked?: boolean;
    defaultChecked?: boolean;
    isDisabled?: boolean;
    isLoading?: boolean;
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
