import type { Placement } from '@floating-ui/dom';
import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor, IconPlacementProps } from '../../foundations';
import { IconValue } from '../Icon';
import { type CoachmarkSlot } from './config';

export type CoachmarkCloseReason = 'finished' | 'skipped' | 'unavailable';

export type CoachmarkProgress = 'dots' | 'text' | 'none';

export interface CoachmarkStep {
    target: React.RefObject<HTMLElement> | string;
    content: React.ReactNode;
    title?: React.ReactNode;
    icon?: IconValue;
    color?: ComponentColor;
    media?: React.ReactNode;
    placement?: Placement;
    nextButtonText?: string;
    highlightPadding?: number;
    highlightRadius?: number;
}

export interface CoachmarkLabels {
    skip: string;
    back: string;
    next: string;
    done: string;
    close: string;
    getProgress: (current: number, total: number) => string;
}

export interface CoachmarkFooterProps {
    activeStep: number;
    stepCount: number;
    isFirst: boolean;
    isLast: boolean;
    next: () => void;
    back: () => void;
    skip: () => void;
}

export interface CoachmarkProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'title' | 'content' | 'children'
        >,
        IconPlacementProps,
        SlotProps<CoachmarkSlot> {
    steps: CoachmarkStep[];
    isOpen: boolean;
    onClose: (reason: CoachmarkCloseReason) => void;
    activeStep?: number;
    defaultActiveStep?: number;
    onStepChange?: (activeStep: number) => void;
    progress?: CoachmarkProgress;
    showOverlay?: boolean;
    showArrow?: boolean;
    showSkipButton?: boolean;
    showCloseButton?: boolean;
    closeIcon?: IconValue;
    width?: string;
    highlightPadding?: number;
    highlightRadius?: number;
    labels?: Partial<CoachmarkLabels>;
    renderFooter?: (props: CoachmarkFooterProps) => React.ReactNode;
}

export type CoachmarkTourProps = Omit<CoachmarkProps, 'isOpen'>;
