import React from 'react';

import { Breakpoint } from '../../foundations';

export type SpacingValue =
    | '0px'
    | '1px'
    | '2px'
    | '3px'
    | '4px'
    | '5px'
    | '6px'
    | '7px'
    | '8px'
    | '9px'
    | '10px'
    | '12px'
    | '14px'
    | '16px'
    | '18px'
    | '20px'
    | '24px'
    | '28px'
    | '32px'
    | '36px'
    | '40px'
    | '48px'
    | '56px'
    | '64px'
    | '72px'
    | '80px'
    | '128px'
    | '160px';

export type LayoutAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

export type LayoutJustify = 'start' | 'center' | 'end' | 'between';

export type GridColumns = number | Partial<Record<Breakpoint, number>>;

interface LayoutBaseProps extends React.HTMLAttributes<HTMLElement> {
    as?: React.ElementType;
    gap?: SpacingValue;
    align?: LayoutAlign;
}

export interface StackProps extends LayoutBaseProps {
    justify?: LayoutJustify;
}

export interface InlineProps extends LayoutBaseProps {
    justify?: LayoutJustify;
}

export interface GridProps extends LayoutBaseProps {
    columns?: GridColumns;
    minColumnWidth?: string;
    justify?: Exclude<LayoutAlign, 'baseline'>;
}

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
    as?: React.ElementType;
    maxWidth?: Breakpoint | (string & {});
    padding?: SpacingValue;
    isCentered?: boolean;
}

export interface StyledContainerProps {
    $maxWidth: string;
    $padding: SpacingValue;
    $isCentered: boolean;
}

export interface StyledFlexProps {
    $gap: SpacingValue;
    $align: LayoutAlign;
    $justify: LayoutJustify;
}

export interface StyledGridProps {
    $gap: SpacingValue;
    $align: LayoutAlign;
    $justify: Exclude<LayoutAlign, 'baseline'>;
    $columns: GridColumns;
    $minColumnWidth?: string;
}
