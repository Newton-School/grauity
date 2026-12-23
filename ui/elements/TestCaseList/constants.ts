import { grauityIconName } from '../../core';
import { TestCaseStatus } from './types';

export const TEST_CASE_STATUS: Record<
    TestCaseStatus,
    { icon: grauityIconName; color: string; text: string }
> = {
    passed: {
        icon: 'check-circle-filled',
        color: 'var(--text-emphasis-success-default, #007a51)',
        text: 'Passed',
    },
    failed: {
        icon: 'close-circle-filled',
        color: 'var(--text-emphasis-error-default, #d22d3a)',
        text: 'Failed',
    },
    running: {
        icon: 'loading',
        color: 'var(--text-emphasis-brand-default, #0673f9)',
        text: 'Running',
    },
    hidden: {
        icon: 'lock',
        color: 'var(--text-emphasis-secondary-default, #5b6271)',
        text: 'Hidden',
    },
    error: {
        icon: 'exclamation-triangle-filled',
        color: 'var(--text-emphasis-warning-default, #de5a02)',
        text: 'Error',
    },
};
