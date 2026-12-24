import React, { memo, useId, useState } from 'react';

import { IconSlot, IconValue } from '../Icon';
import { useTreeViewSlot } from './config';
import { PART_ATTRIBUTE, ROW_ATTRIBUTE, TREE_VIEW_SIZES } from './constants';
import {
    StyledTreeActions,
    StyledTreeBadge,
    StyledTreeCheckbox,
    StyledTreeContent,
    StyledTreeEnd,
    StyledTreeIcon,
    StyledTreeLabel,
    StyledTreeRow,
    StyledTreeSurface,
    StyledTreeToggle,
} from './TreeView.styles';
import {
    TreeRow,
    TreeViewProps,
    TreeViewSelectionMode,
    TreeViewSize,
} from './types';

interface TreeViewRowProps {
    row: TreeRow;
    selectionMode: TreeViewSelectionMode;
    isSelected: boolean;
    isTabbable: boolean;
    shouldAnimateIn: boolean;
    size: TreeViewSize;
    showGuides: boolean;
    showCheckboxes: boolean;
    expandIcon: IconValue;
    checkIcon: IconValue;
    renderItem?: TreeViewProps['renderItem'];
    renderActions?: TreeViewProps['renderActions'];
}

const TreeViewRow = ({
    row,
    selectionMode,
    isSelected,
    isTabbable,
    shouldAnimateIn,
    size,
    showGuides,
    showCheckboxes,
    expandIcon,
    checkIcon,
    renderItem,
    renderActions,
}: TreeViewRowProps) => {
    const slot = useTreeViewSlot();

    const labelId = useId();
    const [isAnimated] = useState(shouldAnimateIn);
    const { item, level, position, setSize, isExpandable, isExpanded } = row;
    const { icon, expandedIcon = icon, label, badge } = item;
    const isDisabled = !!item.isDisabled;
    const isPlainBadge = ['string', 'number'].includes(typeof badge);
    const actions = renderActions?.(item);
    const hasBadge = !renderItem && badge !== undefined && badge !== null;

    return (
        <StyledTreeRow
            {...slot('row')}
            role="treeitem"
            aria-labelledby={labelId}
            aria-level={level}
            aria-posinset={position}
            aria-setsize={setSize}
            aria-expanded={isExpandable ? isExpanded : undefined}
            aria-selected={selectionMode === 'none' ? undefined : isSelected}
            aria-disabled={isDisabled || undefined}
            tabIndex={isTabbable ? 0 : -1}
            {...{ [ROW_ATTRIBUTE]: item.id }}
            $level={level}
            $size={size}
            $showGuides={showGuides}
            $isAnimated={isAnimated}
        >
            <StyledTreeSurface
                {...slot('surface')}
                $level={level}
                $size={size}
                $isTinted={isSelected && !showCheckboxes}
                $isDisabled={isDisabled}
            >
                <StyledTreeToggle
                    {...slot('toggle')}
                    aria-hidden="true"
                    $isExpanded={isExpanded}
                    {...(isExpandable && { [PART_ATTRIBUTE]: 'toggle' })}
                >
                    {isExpandable && (
                        <IconSlot
                            icon={expandIcon}
                            size="16"
                            color="currentColor"
                        />
                    )}
                </StyledTreeToggle>
                {showCheckboxes && (
                    <StyledTreeCheckbox
                        {...slot('checkbox')}
                        aria-hidden="true"
                        $isSelected={isSelected}
                    >
                        {isSelected && (
                            <IconSlot
                                icon={checkIcon}
                                size="14"
                                color="currentColor"
                            />
                        )}
                    </StyledTreeCheckbox>
                )}
                <StyledTreeContent {...slot('content')} id={labelId}>
                    {renderItem ? (
                        renderItem(item, {
                            level,
                            isExpandable,
                            isExpanded,
                            isSelected,
                            isDisabled,
                        })
                    ) : (
                        <>
                            <StyledTreeIcon {...slot('icon')}>
                                <IconSlot
                                    icon={isExpanded ? expandedIcon : icon}
                                    size={TREE_VIEW_SIZES[size].iconSize}
                                    color="currentColor"
                                />
                            </StyledTreeIcon>
                            <StyledTreeLabel {...slot('label')}>
                                {label}
                            </StyledTreeLabel>
                        </>
                    )}
                </StyledTreeContent>
                {(hasBadge || actions) && (
                    <StyledTreeEnd {...slot('end')}>
                        {hasBadge && (
                            <StyledTreeBadge
                                {...slot('badge')}
                                $isPlain={isPlainBadge}
                            >
                                {badge}
                            </StyledTreeBadge>
                        )}
                        {actions && (
                            <StyledTreeActions
                                {...slot('actions')}
                                {...{ [PART_ATTRIBUTE]: 'actions' }}
                            >
                                {actions}
                            </StyledTreeActions>
                        )}
                    </StyledTreeEnd>
                )}
            </StyledTreeSurface>
        </StyledTreeRow>
    );
};

export default memo(TreeViewRow);
