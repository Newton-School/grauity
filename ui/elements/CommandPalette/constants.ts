import { CommandPaletteLabels } from './types';

export const DEFAULT_LABELS: CommandPaletteLabels = {
    commands: 'Commands',
    back: 'Back',
    close: 'Close',
    loading: 'Loading',
    nested: 'Opens more commands',
    navigateHint: 'Navigate',
    selectHint: 'Select',
    backHint: 'Back',
    emptyTitle: (search) =>
        search ? `No results for “${search}”` : 'Nothing here yet',
    emptyDescription: 'Try a shorter or different word.',
    resultCount: (count) => (count === 1 ? '1 result' : `${count} results`),
};

export const OVERLAY_COLOR =
    'color-mix(in srgb, var(--alpha-overlay, #16191dcc) 55%, transparent)';

export const STEP_SCORES = {
    next: 1,
    wordStart: 0.85,
    sameWord: 0.4,
    otherWord: 0.05,
};

export const MIN_LABEL_SCORE = 0.02;

export const MIN_DESCRIPTION_SCORE = 0.35;

export const FIELD_WEIGHTS = { label: 1, keyword: 0.8, description: 0.6 };

export const SEPARATE_WORDS_WEIGHT = 0.9;

export const NESTED_WEIGHT = 0.95;

export const SKELETON_WIDTHS = ['38%', '52%', '30%', '46%'];
