import { grauityIconSizeName } from '../../core';
import { TreeViewLabels, TreeViewSize } from './types';

export const DEFAULT_LABELS: TreeViewLabels = {
    loading: 'Loading',
    loadError: 'Could not load the items',
    retry: 'Try again',
};

export const TREE_VIEW_SIZES: Record<
    TreeViewSize,
    {
        height: number;
        indent: number;
        fontSize: string;
        iconSize: grauityIconSizeName;
    }
> = {
    small: { height: 28, indent: 20, fontSize: '13px', iconSize: '16' },
    medium: {
        height: 36,
        indent: 24,
        fontSize: 'var(--font-size-14px, 14px)',
        iconSize: '20',
    },
};

export const TOGGLE_SIZE = 24;

export const ROW_PADDING = 4;

export const ROW_ATTRIBUTE = 'data-tree-id';

export const PART_ATTRIBUTE = 'data-tree-part';
