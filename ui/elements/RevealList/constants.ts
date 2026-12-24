import { RevealListLabels } from './types';

export const DEFAULT_REVEAL_LIST_LABELS: RevealListLabels = {
    reveal: 'Reveal',
    cancel: 'Cancel',
    getItemTitle: (index) => `Item ${index + 1}`,
    getCount: (revealedCount, total) => `${revealedCount} of ${total} open`,
};

export const MAX_STACKED_CARDS = 2;
