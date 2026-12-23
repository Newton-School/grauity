import React from 'react';

export type AnswerResult = 'correct' | 'incorrect' | 'missed';

export type AnswerOptionState = 'idle' | 'selected' | AnswerResult;

export interface AnswerOption {
    value: string;
    content: React.ReactNode;
    isDisabled?: boolean;
}

export interface AnswerOptionGroupProps
    extends Omit<
        React.HTMLAttributes<HTMLDivElement>,
        'onChange' | 'defaultValue'
    > {
    options: AnswerOption[];
    isMultiple?: boolean;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    name?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    isSubmitted?: boolean;
    correctValues?: string[];
    explanation?: React.ReactNode;
    isLocked?: boolean;
    isDisabled?: boolean;
}
