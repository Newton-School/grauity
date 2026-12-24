import React, { forwardRef, useId, useState } from 'react';

import { useControllableState } from '../../../hooks';
import VisuallyHidden from '../VisuallyHidden';
import { configureSortableList, useSortableListSlot } from './config';
import { getDefaultLabels, MOVE_ICONS } from './constants';
import DragCursor from './DragCursor.styles';
import SnapshotBoundary from './SnapshotBoundary';
import SortableItem from './SortableItem';
import {
    StyledSortableItems,
    StyledSortableList,
    StyledSortableTrack,
    StyledSortableWell,
} from './SortableList.styles';
import { SortableListProps } from './types';
import useSortable from './useSortable';
import { moveItem } from './utils';

const getFallbackLabel = (item: unknown, index: number) =>
    typeof item === 'string' ? item : `Item ${index + 1}`;

const SortableListRoot = <T,>(
    props: SortableListProps<T>,
    ref: React.ForwardedRef<HTMLDivElement>
) => {
    const {
        items: itemsProp,
        defaultItems = [],
        getItemId,
        getItemLabel = getFallbackLabel,
        renderItem,
        onReorder,
        orientation = 'vertical',
        variant = 'raised',
        size = 'medium',
        gap = variant === 'divided' ? '0px' : '8px',
        showDragHandle = true,
        dragHandleIcon = 'grip-vertical',
        showMoveButtons = true,
        movePreviousIcon = MOVE_ICONS[orientation].previous,
        moveNextIcon = MOVE_ICONS[orientation].next,
        isItemDisabled,
        isDisabled = false,
        labels: labelsProp,
        ariaLabel,
        ...rest
    } = props;
    const slot = useSortableListSlot();

    const instructionsId = useId();
    const [message, setMessage] = useState('');
    const [items, setItems] = useControllableState<T[]>(
        itemsProp,
        defaultItems
    );
    const labels = { ...getDefaultLabels(orientation), ...labelsProp };
    const ids = items.map(getItemId);

    const {
        activeId,
        isPointerDragging,
        trackRef,
        wellRef,
        registerNode,
        capture,
        settle,
        moveTo,
        handleKeyDown,
        handleBlur,
        handlePointerDown,
    } = useSortable({
        ids,
        isVertical: orientation === 'vertical',
        hasTouchDelay: !showDragHandle,
        onMove: (from, to) => {
            const next = moveItem(items, from, to);
            setItems(next);
            onReorder?.(next, { from, to });
        },
        onAnnounce: (event, index, position) =>
            setMessage(
                labels[event]({
                    label: getItemLabel(items[index], index),
                    position: position + 1,
                    total: items.length,
                })
            ),
    });

    return (
        <StyledSortableList {...slot('root')} {...rest} ref={ref}>
            {isPointerDragging && <DragCursor $cursor="grabbing" />}
            <VisuallyHidden id={instructionsId} hidden>
                {labels.instructions}
            </VisuallyHidden>
            <SnapshotBoundary
                signature={ids.join('\n')}
                isSorting={activeId !== null}
                capture={capture}
                onSettle={settle}
            >
                <StyledSortableTrack
                    {...slot('track')}
                    ref={trackRef}
                    $orientation={orientation}
                    $variant={variant}
                    data-sorting={activeId !== null}
                >
                    <StyledSortableWell
                        {...slot('well')}
                        ref={wellRef}
                        $variant={variant}
                        data-visible={activeId !== null}
                    />
                    <StyledSortableItems
                        {...slot('items')}
                        role="list"
                        aria-label={ariaLabel}
                        $orientation={orientation}
                        $gap={`var(--spacing-${gap}, ${gap})`}
                    >
                        {items.map((item, index) => {
                            const id = ids[index];
                            const isFixed =
                                isDisabled || !!isItemDisabled?.(item, index);

                            return (
                                <SortableItem
                                    key={id}
                                    label={getItemLabel(item, index)}
                                    labels={labels}
                                    instructionsId={instructionsId}
                                    orientation={orientation}
                                    variant={variant}
                                    size={size}
                                    showDragHandle={showDragHandle}
                                    dragHandleIcon={dragHandleIcon}
                                    showMoveButtons={showMoveButtons}
                                    movePreviousIcon={movePreviousIcon}
                                    moveNextIcon={moveNextIcon}
                                    isFirst={index === 0}
                                    isLast={index === items.length - 1}
                                    isLifted={activeId === id}
                                    isDisabled={isFixed}
                                    registerNode={(node) =>
                                        registerNode(id, node)
                                    }
                                    onStep={(step) =>
                                        moveTo(index, index + step)
                                    }
                                    onKeyDown={(event) =>
                                        handleKeyDown(event, id)
                                    }
                                    onBlur={handleBlur}
                                    onPointerDown={(event) =>
                                        handlePointerDown(event, id)
                                    }
                                >
                                    {renderItem(item, {
                                        index,
                                        isFirst: index === 0,
                                        isLast: index === items.length - 1,
                                        isDragging: activeId === id,
                                        isDisabled: isFixed,
                                        move: (toIndex) =>
                                            moveTo(index, toIndex),
                                    })}
                                </SortableItem>
                            );
                        })}
                    </StyledSortableItems>
                </StyledSortableTrack>
            </SnapshotBoundary>
            <VisuallyHidden
                role="status"
                aria-live="assertive"
                aria-atomic="true"
            >
                {message}
            </VisuallyHidden>
        </StyledSortableList>
    );
};

const SortableList = forwardRef(SortableListRoot) as (<T>(
    props: SortableListProps<T> & React.RefAttributes<HTMLDivElement>
) => React.ReactElement | null) & { displayName?: string };

SortableList.displayName = 'NSSortableList';

export default configureSortableList(SortableList);
