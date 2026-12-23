import { grauityIconName } from '../../core';
import { AnswerOptionState, AnswerResult } from './types';

export const RESULT_ICONS: Record<AnswerResult, grauityIconName> = {
    correct: 'check-circle-filled',
    incorrect: 'close-circle-filled',
    missed: 'check-circle',
};

export const RESULT_ICON_COLORS: Record<AnswerResult, string> = {
    correct: 'var(--text-emphasis-success-default, #007a51)',
    incorrect: 'var(--text-emphasis-error-default, #d22d3a)',
    missed: 'var(--text-emphasis-success-default, #007a51)',
};

export const OPTION_COLORS: Record<
    AnswerOptionState,
    {
        border: string;
        background: string;
        text: string;
        letterBackground: string;
        letterText: string;
    }
> = {
    idle: {
        border: 'var(--border-subtle-primary-default, #e1e5ea)',
        background: 'var(--bg-subtle-primary-default, #ffffff)',
        text: 'var(--text-emphasis-primary-default, #16191d)',
        letterBackground: 'var(--bg-subtle-tertiary-default, #edeff3)',
        letterText: 'var(--text-emphasis-primary-default, #16191d)',
    },
    selected: {
        border: 'var(--border-subtle-primary-default, #e1e5ea)',
        background: 'var(--bg-subtle-brand-default, #e5f1ff)',
        text: 'var(--text-emphasis-brand-default, #0673f9)',
        letterBackground: 'var(--bg-subtle-primary-default, #ffffff)',
        letterText: 'var(--text-emphasis-brand-default, #0673f9)',
    },
    correct: {
        border: 'var(--border-emphasis-success-default, #009965)',
        background: 'var(--bg-subtle-success-default, #d9fced)',
        text: 'var(--text-emphasis-primary-default, #16191d)',
        letterBackground: 'var(--bg-subtle-primary-default, #ffffff)',
        letterText: 'var(--text-emphasis-success-default, #007a51)',
    },
    incorrect: {
        border: 'var(--border-emphasis-error-default, #d22d3a)',
        background: 'var(--bg-subtle-error-default, #ffe5e7)',
        text: 'var(--text-emphasis-primary-default, #16191d)',
        letterBackground: 'var(--bg-subtle-primary-default, #ffffff)',
        letterText: 'var(--text-emphasis-error-default, #d22d3a)',
    },
    missed: {
        border: 'var(--border-emphasis-success-default, #009965)',
        background: 'var(--bg-subtle-primary-default, #ffffff)',
        text: 'var(--text-emphasis-primary-default, #16191d)',
        letterBackground: 'var(--bg-subtle-tertiary-default, #edeff3)',
        letterText: 'var(--text-emphasis-primary-default, #16191d)',
    },
};
