import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type TextDiffSlot } from './config';

export type TextDiffGranularity = 'word' | 'line';
export type TextDiffLayout = 'inline' | 'split';
export type TextDiffDecision = 'accepted' | 'rejected';
export type TextDiffDecisions = Record<number, TextDiffDecision>;

export interface TextDiffSegment {
    type: 'same' | 'change';
    index?: number;
    text?: string;
    removed?: string;
    added?: string;
}

export interface TextDiffResult {
    text: string;
    decisions: TextDiffDecisions;
    isComplete: boolean;
}

export interface TextDiffLabels {
    before: string;
    after: string;
    added: string;
    removed: string;
    accept: (position: number) => string;
    reject: (position: number) => string;
    undo: (position: number) => string;
    acceptAll: string;
    rejectAll: string;
    getProgress: (reviewed: number, total: number) => string;
    getStats: (added: number, removed: number) => string;
    noChanges: React.ReactNode;
}

export interface TextDiffProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'>,
        SlotProps<TextDiffSlot> {
    before: string;
    after: string;
    granularity?: TextDiffGranularity;
    layout?: TextDiffLayout;
    title?: React.ReactNode;
    showStats?: boolean;
    isReviewable?: boolean;
    showChangeActions?: boolean;
    showBulkActions?: boolean;
    decisions?: TextDiffDecisions;
    defaultDecisions?: TextDiffDecisions;
    onDecisionsChange?: (
        decisions: TextDiffDecisions,
        result: TextDiffResult
    ) => void;
    isDisabled?: boolean;
    acceptIcon?: IconValue;
    rejectIcon?: IconValue;
    undoIcon?: IconValue;
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    maxHeight?: string;
    labels?: Partial<TextDiffLabels>;
}
