import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { SpacingValue } from '../Layout/types';
import { type SplitterSlot } from './config';

export type SplitterOrientation = 'horizontal' | 'vertical';

export type SplitterVariant = 'plain' | 'framed' | 'separated';

export interface SplitterHandleState {
    index: number;
    orientation: SplitterOrientation;
    isDragging: boolean;
    isDisabled: boolean;
    canCollapse: boolean;
    isCollapsed: boolean;
    toggleCollapse: () => void;
    reset: () => void;
}

export interface SplitterLabels {
    handle: (index: number) => string;
    stepBack: (index: number) => string;
    stepForward: (index: number) => string;
    size: (size: number) => string;
}

export interface SplitterProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'>,
        SlotProps<SplitterSlot> {
    orientation?: SplitterOrientation;
    variant?: SplitterVariant;
    sizes?: number[];
    defaultSizes?: number[];
    onSizesChange?: (sizes: number[]) => void;
    onSizesCommit?: (sizes: number[]) => void;
    handle?: React.ReactNode;
    renderHandle?: (state: SplitterHandleState) => React.ReactNode;
    showHandleGrip?: boolean;
    handleGripIcon?: IconValue;
    showStepButtons?: boolean;
    stepBackIcon?: IconValue;
    stepForwardIcon?: IconValue;
    keyboardStep?: number;
    hitAreaSize?: number;
    gap?: SpacingValue;
    isDisabled?: boolean;
    labels?: Partial<SplitterLabels>;
}

export interface SplitterPanelState {
    size: number;
    isCollapsed: boolean;
}

export interface SplitterPanelProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    defaultSize?: number;
    minSize?: number;
    maxSize?: number;
    isCollapsible?: boolean;
    collapsedSize?: number;
    onCollapsedChange?: (isCollapsed: boolean) => void;
    showSurface?: boolean;
    children?:
        | React.ReactNode
        | ((state: SplitterPanelState) => React.ReactNode);
}

export interface PanelLimits {
    min: number;
    max: number;
    collapsed: number | null;
}
