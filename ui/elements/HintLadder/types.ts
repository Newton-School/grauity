import React from 'react';

export interface HintLadderStep {
    content?: React.ReactNode;
    title?: string;
    cost?: string;
    confirmMessage?: React.ReactNode;
}

export interface HintLadderProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    hints: HintLadderStep[];
    solution?: HintLadderStep;
    revealedCount?: number;
    defaultRevealedCount?: number;
    onReveal?: (revealedCount: number) => void;
    title?: string;
    isLoading?: boolean;
    isDisabled?: boolean;
}
