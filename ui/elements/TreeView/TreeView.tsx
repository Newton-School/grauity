import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import useTypeahead from '../Menu/useTypeahead';
import { findTypeaheadMatch } from '../Menu/utils';
import { configureTreeView, useTreeViewSlot } from './config';
import { DEFAULT_LABELS, PART_ATTRIBUTE, ROW_ATTRIBUTE } from './constants';
import { StyledTreeView } from './TreeView.styles';
import TreeViewRow from './TreeViewRow';
import TreeViewStatusRow from './TreeViewStatusRow';
import { TreeRow, TreeViewEvent, TreeViewProps } from './types';
import useLazyChildren from './useLazyChildren';
import {
    addIds,
    getItemText,
    getRange,
    getTabbableId,
    getTreeRows,
    toggleId,
} from './utils';

const NO_IDS: string[] = [];

const TreeView = forwardRef<HTMLDivElement, TreeViewProps>((props, ref) => {
    const {
        items = [],
        selectionMode = 'single',
        selectedIds: selectedIdsProp,
        defaultSelectedIds = NO_IDS,
        onSelectedIdsChange,
        expandedIds: expandedIdsProp,
        defaultExpandedIds = NO_IDS,
        onExpandedIdsChange,
        onItemClick,
        onLoadChildren,
        shouldExpandOnClick = selectionMode === 'none',
        renderItem,
        renderActions,
        showGuides = false,
        showCheckboxes = selectionMode === 'multiple',
        size = 'medium',
        expandIcon = 'chevron-right',
        checkIcon = 'check',
        labels: labelsProp,
        ariaLabel,
        onClick,
        onKeyDown,
        onFocus,
        ...rest
    } = props;
    const slot = useTreeViewSlot();

    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const rangeStartId = useRef<string | null>(null);
    const hasMounted = useRef(false);
    const addToTypeahead = useTypeahead();
    const [focusedId, setFocusedId] = useState<string | null>(null);
    const [selectedIds, setSelectedIds] = useControllableState(
        selectedIdsProp,
        defaultSelectedIds,
        onSelectedIdsChange
    );
    const [expandedIds, setExpandedIds] = useControllableState(
        expandedIdsProp,
        defaultExpandedIds,
        onExpandedIdsChange
    );
    const { failedIds, load, settle, clearFailure } =
        useLazyChildren(onLoadChildren);

    const rows = useMemo(
        () => getTreeRows(items, { expandedIds, failedIds }),
        [items, expandedIds, failedIds]
    );
    const itemRows = useMemo(
        () => rows.filter(({ type }) => type === 'item'),
        [rows]
    );
    const tabbableId = getTabbableId(itemRows, focusedId, selectedIds);

    useEffect(() => {
        hasMounted.current = true;
    }, []);

    useEffect(() => {
        rows.forEach(({ type, item }) => {
            if (type === 'loading') {
                load(item);
            } else if (item.children) {
                settle(item.id);
            }
        });
    }, [rows]);

    const setExpanded = (row: TreeRow, isExpanded: boolean) => {
        const { item, isExpandable } = row;
        if (!isExpandable || item.isDisabled) {
            return;
        }
        if (expandedIds.includes(item.id) !== isExpanded) {
            setExpandedIds(toggleId(expandedIds, item.id));
        }
        if (!isExpanded) {
            clearFailure(item.id);
        }
    };

    const select = ({ item }: TreeRow, isRange: boolean) => {
        if (item.isDisabled || selectionMode === 'none') {
            return;
        }
        if (selectionMode === 'single') {
            if (!selectedIds.includes(item.id)) {
                setSelectedIds([item.id]);
            }
            return;
        }
        if (isRange && rangeStartId.current) {
            const range = getRange(itemRows, rangeStartId.current, item.id);
            setSelectedIds(addIds(selectedIds, range));
            return;
        }
        rangeStartId.current = item.id;
        setSelectedIds(toggleId(selectedIds, item.id));
    };

    const activate = (row: TreeRow, event: TreeViewEvent) => {
        if (row.item.isDisabled) {
            return;
        }
        onItemClick?.(row.item, event);
        select(row, event.shiftKey);
        if (shouldExpandOnClick) {
            setExpanded(row, !row.isExpanded);
        }
    };

    const getRowIndex = (target: EventTarget) => {
        const element = (target as Element).closest(`[${ROW_ATTRIBUTE}]`);
        if (!element || !rootRef.current?.contains(element)) {
            return -1;
        }
        const id = element.getAttribute(ROW_ATTRIBUTE);
        return itemRows.findIndex(({ item }) => item.id === id);
    };

    const focusRow = (index: number) =>
        rootRef.current
            ?.querySelectorAll<HTMLElement>(`[${ROW_ATTRIBUTE}]`)
            [index]?.focus();

    const retry = (id: string) => {
        focusRow(itemRows.findIndex(({ item }) => item.id === id));
        clearFailure(id);
    };

    const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
        onFocus?.(event);
        const row = itemRows[getRowIndex(event.target)];
        if (row) {
            setFocusedId(row.item.id);
        }
    };

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        onClick?.(event);
        const row = itemRows[getRowIndex(event.target)];
        const part = (event.target as Element)
            .closest(`[${PART_ATTRIBUTE}]`)
            ?.getAttribute(PART_ATTRIBUTE);
        if (!row || part === 'actions') {
            return;
        }
        if (part === 'toggle') {
            setExpanded(row, !row.isExpanded);
        } else {
            activate(row, event);
        }
    };

    const moveTo = (index: number, from: TreeRow, isExtending: boolean) => {
        const next = itemRows[index];
        if (!next) {
            return;
        }
        focusRow(index);
        if (isExtending && selectionMode === 'multiple') {
            const range = getRange(itemRows, from.item.id, next.item.id);
            setSelectedIds(addIds(selectedIds, range));
        }
    };

    const handleArrowRight = (row: TreeRow, index: number) => {
        if (row.isExpandable && !row.isExpanded) {
            setExpanded(row, true);
        } else if (itemRows[index + 1]?.parentId === row.item.id) {
            focusRow(index + 1);
        }
    };

    const handleArrowLeft = (row: TreeRow) => {
        if (row.isExpanded && !row.item.isDisabled) {
            setExpanded(row, false);
        } else {
            focusRow(
                itemRows.findIndex(({ item }) => item.id === row.parentId)
            );
        }
    };

    const expandSiblings = ({ parentId }: TreeRow) => {
        const siblingIds = itemRows
            .filter(
                (row) =>
                    row.parentId === parentId &&
                    row.isExpandable &&
                    !row.item.isDisabled
            )
            .map(({ item }) => item.id);
        setExpandedIds(addIds(expandedIds, siblingIds));
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        const isOnRow = (event.target as Element).hasAttribute(ROW_ATTRIBUTE);
        const index = getRowIndex(event.target);
        const row = itemRows[index];
        if (!isOnRow || !row || event.defaultPrevented || event.altKey) {
            return;
        }
        const { key, shiftKey } = event;

        if (event.ctrlKey || event.metaKey) {
            if (key.toLowerCase() === 'a' && selectionMode === 'multiple') {
                event.preventDefault();
                const allIds = itemRows
                    .filter(({ item }) => !item.isDisabled)
                    .map(({ item }) => item.id);
                setSelectedIds(addIds(selectedIds, allIds));
            }
            return;
        }

        const actions: Record<string, () => void> = {
            ArrowDown: () => moveTo(index + 1, row, shiftKey),
            ArrowUp: () => moveTo(index - 1, row, shiftKey),
            Home: () => focusRow(0),
            End: () => focusRow(itemRows.length - 1),
            ArrowRight: () => handleArrowRight(row, index),
            ArrowLeft: () => handleArrowLeft(row),
            Enter: () => activate(row, event),
            ' ': () =>
                selectionMode === 'none'
                    ? activate(row, event)
                    : select(row, shiftKey),
            '*': () => expandSiblings(row),
        };

        if (actions[key]) {
            event.preventDefault();
            actions[key]();
        } else if (key.length === 1) {
            const match = findTypeaheadMatch(
                itemRows.map(({ item }) => getItemText(item)),
                addToTypeahead(key),
                index
            );
            focusRow(match);
        }
    };

    return (
        <StyledTreeView
            {...slot('root')}
            role="tree"
            aria-label={ariaLabel}
            aria-multiselectable={selectionMode === 'multiple' || undefined}
            {...rest}
            ref={mergedRef}
            onFocus={handleFocus}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
        >
            {rows.map((row) =>
                row.type === 'item' ? (
                    <TreeViewRow
                        key={row.item.id}
                        row={row}
                        selectionMode={selectionMode}
                        isSelected={
                            selectionMode !== 'none' &&
                            selectedIds.includes(row.item.id)
                        }
                        isTabbable={row.item.id === tabbableId}
                        shouldAnimateIn={hasMounted.current}
                        size={size}
                        showGuides={showGuides}
                        showCheckboxes={showCheckboxes}
                        expandIcon={expandIcon}
                        checkIcon={checkIcon}
                        renderItem={renderItem}
                        renderActions={renderActions}
                    />
                ) : (
                    <TreeViewStatusRow
                        key={`${row.item.id}-status`}
                        row={row}
                        size={size}
                        showGuides={showGuides}
                        labels={labels}
                        onRetry={() => retry(row.item.id)}
                    />
                )
            )}
        </StyledTreeView>
    );
});

TreeView.displayName = 'NSTreeView';

export default configureTreeView(TreeView);
