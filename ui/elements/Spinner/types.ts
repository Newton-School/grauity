import React from 'react';

export type SpinnerSize = 'small' | 'medium' | 'large';

export interface SpinnerProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
    size?: SpinnerSize;
    color?: string;
    label?: string | null;
}

export interface StyledSpinnerProps {
    $size: SpinnerSize;
    $color: string;
}
