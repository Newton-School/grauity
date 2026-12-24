import React from 'react';

import Spinner from '../Spinner';
import { useTreeViewSlot } from './config';
import {
    StyledTreeRetry,
    StyledTreeRow,
    StyledTreeStatus,
    StyledTreeSurface,
    StyledTreeToggle,
} from './TreeView.styles';
import { TreeRow, TreeViewLabels, TreeViewSize } from './types';

interface TreeViewStatusRowProps {
    row: TreeRow;
    size: TreeViewSize;
    showGuides: boolean;
    labels: TreeViewLabels;
    onRetry: () => void;
}

const TreeViewStatusRow = ({
    row: { type, level },
    size,
    showGuides,
    labels,
    onRetry,
}: TreeViewStatusRowProps) => {
    const slot = useTreeViewSlot();

    return (
        <StyledTreeRow
            {...slot('row')}
            role="treeitem"
            aria-level={level}
            aria-posinset={1}
            aria-setsize={1}
            aria-disabled={type === 'loading' || undefined}
            $level={level}
            $size={size}
            $showGuides={showGuides}
            $isAnimated
        >
            <StyledTreeSurface {...slot('surface')} $level={level} $size={size}>
                <StyledTreeToggle {...slot('toggle')}>
                    {type === 'loading' && (
                        <Spinner
                            size="small"
                            color="currentColor"
                            label={null}
                        />
                    )}
                </StyledTreeToggle>
                <StyledTreeStatus {...slot('status')}>
                    {type === 'loading' ? labels.loading : labels.loadError}
                </StyledTreeStatus>
                {type === 'error' && (
                    <StyledTreeRetry
                        {...slot('retry')}
                        type="button"
                        onClick={onRetry}
                    >
                        {labels.retry}
                    </StyledTreeRetry>
                )}
            </StyledTreeSurface>
        </StyledTreeRow>
    );
};

export default TreeViewStatusRow;
