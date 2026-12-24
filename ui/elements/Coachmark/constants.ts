import { CoachmarkLabels } from './types';

export const DEFAULT_COACHMARK_LABELS: CoachmarkLabels = {
    skip: 'Skip',
    back: 'Back',
    next: 'Next',
    done: 'Done',
    close: 'Close',
    getProgress: (current, total) => `${current} of ${total}`,
};
