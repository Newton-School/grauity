import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type ProgressBarSlot } from './config';

export type ProgressBarColor =
    | 'brand'
    | 'success'
    | 'warning'
    | 'error'
    | 'yellow'
    | 'purple';

export type ProgressBarVariant =
    | 'bar'
    | 'segments'
    | 'wave'
    | 'ring'
    | 'dial'
    | 'gauge'
    | 'liquid';

export type ProgressBarSize = 'small' | 'medium' | 'large';

export interface ProgressPart {
    id?: string | number;
    label: React.ReactNode;
    value: number;
    valueText?: React.ReactNode;
    color?: ComponentColor;
}

export interface ProgressThreshold {
    from: number;
    color: ProgressBarColor;
}

export interface ProgressMilestone {
    value: number;
    label?: React.ReactNode;
    icon?: IconValue;
}

export interface ProgressGoal {
    value: number;
    label?: React.ReactNode;
}

export interface ProgressBarProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
        SlotProps<ProgressBarSlot> {
    value?: number;
    max?: number;
    label?: React.ReactNode;
    valueText?: string;
    color?: ProgressBarColor;
    size?: ProgressBarSize;
    variant?: ProgressBarVariant;
    children?: React.ReactNode;
    isIndeterminate?: boolean;
    isPaused?: boolean;
    ariaLabel?: string;
    buffer?: number;
    parts?: ProgressPart[];
    showLegend?: boolean;
    thresholds?: ProgressThreshold[];
    milestones?: ProgressMilestone[];
    goal?: ProgressGoal;
    steps?: number;
    thickness?: number;
    diameter?: number;
    shouldAnimateOnMount?: boolean;
    shouldCelebrate?: boolean;
}

export interface ResolvedPart extends ProgressPart {
    key: string | number;
    color: ComponentColor;
    start: number;
    end: number;
}

export interface ProgressShapeProps {
    percent: number;
    previousPercent: number;
    color: ProgressBarColor;
    size: ProgressBarSize;
    thickness?: number;
    diameter?: number;
    steps?: number;
    isIndeterminate: boolean;
    isPaused: boolean;
    shouldAnimateOnMount: boolean;
    isCelebrating: boolean;
    bufferPercent?: number;
    parts?: ResolvedPart[];
    activePart?: ResolvedPart['key'] | null;
    onPartHover?: (key: ResolvedPart['key'] | null) => void;
    thresholds?: { start: number; end: number; color: ProgressBarColor }[];
    goalPercent?: number;
    trackProps?: React.HTMLAttributes<HTMLDivElement>;
    children?: React.ReactNode;
}
