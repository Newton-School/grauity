import React from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
    orientation?: DividerOrientation;
    label?: React.ReactNode;
}

export interface StyledDividerProps {
    $orientation: DividerOrientation;
    $hasLabel: boolean;
}
