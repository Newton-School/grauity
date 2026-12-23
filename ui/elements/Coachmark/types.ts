import type { Placement } from '@floating-ui/dom';
import React from 'react';

export type CoachmarkCloseReason = 'finished' | 'skipped' | 'unavailable';

export interface CoachmarkStep {
    target: React.RefObject<HTMLElement> | string;
    content: React.ReactNode;
    title?: string;
    placement?: Placement;
}

export interface CoachmarkProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'content'> {
    steps: CoachmarkStep[];
    isOpen: boolean;
    onClose: (reason: CoachmarkCloseReason) => void;
    stepIndex?: number;
    defaultStepIndex?: number;
    onStepChange?: (stepIndex: number) => void;
}

export type CoachmarkTourProps = Omit<CoachmarkProps, 'isOpen'>;
