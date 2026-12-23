import React from 'react';

export type ProgressBarColor =
    | 'brand'
    | 'success'
    | 'warning'
    | 'error'
    | 'yellow'
    | 'purple';

export type ProgressBarSize = 'small' | 'medium' | 'large';

export interface ProgressBarProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'color'> {
    value?: number;
    max?: number;
    label?: React.ReactNode;
    valueText?: string;
    color?: ProgressBarColor;
    size?: ProgressBarSize;
    isIndeterminate?: boolean;
    ariaLabel?: string;
}

export interface StyledProgressTrackProps {
    $size: ProgressBarSize;
}

export interface StyledProgressFillProps {
    $color: ProgressBarColor;
    $isIndeterminate: boolean;
}
