import React from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerVariant = 'solid' | 'dashed' | 'fade';

export type DividerAlign = 'start' | 'center' | 'end';

export interface DividerProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
    orientation?: DividerOrientation;
    variant?: DividerVariant;
    label?: React.ReactNode;
    align?: DividerAlign;
    color?: string;
}

export interface StyledDividerProps {
    $orientation: DividerOrientation;
    $variant: DividerVariant;
    $align: DividerAlign;
    $color: string;
    $hasLabel: boolean;
}
