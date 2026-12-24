import { TextDiffLabels } from './types';

export const MAX_DIFF_EDITS = 2_000;

export const TEXT_DIFF_LABELS: TextDiffLabels = {
    before: 'Before',
    after: 'After',
    added: 'Added',
    removed: 'Removed',
    accept: (position) => `Accept change ${position}`,
    reject: (position) => `Reject change ${position}`,
    undo: (position) => `Undo the decision on change ${position}`,
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    getProgress: (reviewed, total) => `${reviewed} of ${total} reviewed`,
    getStats: (added, removed) => `${added} added, ${removed} removed`,
    noChanges: 'The texts are the same',
};
