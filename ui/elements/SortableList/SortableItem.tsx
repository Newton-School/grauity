import React from 'react';

import { IconSlot, IconValue } from '../Icon';
import { useSortableListSlot } from './config';
import {
    StyledSortableAction,
    StyledSortableActions,
    StyledSortableContent,
    StyledSortableHandle,
    StyledSortableItem,
    StyledSortableSurface,
} from './SortableList.styles';
import {
    SortableListLabels,
    SortableListOrientation,
    SortableListSize,
    SortableListVariant,
} from './types';
import { isInteractiveTarget } from './utils';

interface SortableItemProps {
    label: string;
    labels: SortableListLabels;
    instructionsId: string;
    orientation: SortableListOrientation;
    variant: SortableListVariant;
    size: SortableListSize;
    showDragHandle: boolean;
    dragHandleIcon: IconValue;
    showMoveButtons: boolean;
    movePreviousIcon: IconValue;
    moveNextIcon: IconValue;
    isFirst: boolean;
    isLast: boolean;
    isLifted: boolean;
    isDisabled: boolean;
    registerNode: (node: HTMLElement | null) => void;
    onStep: (step: -1 | 1) => void;
    onKeyDown: (event: React.KeyboardEvent) => void;
    onBlur: () => void;
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
    children: React.ReactNode;
}

const SortableItem = ({
    label,
    labels,
    instructionsId,
    orientation,
    variant,
    size,
    showDragHandle,
    dragHandleIcon,
    showMoveButtons,
    movePreviousIcon,
    moveNextIcon,
    isFirst,
    isLast,
    isLifted,
    isDisabled,
    registerNode,
    onStep,
    onKeyDown,
    onBlur,
    onPointerDown,
    children,
}: SortableItemProps) => {
    const slot = useSortableListSlot();

    const isWholeDraggable = !showDragHandle && !isDisabled;

    const wholeItemProps = isWholeDraggable && {
        tabIndex: 0,
        role: 'group',
        'aria-roledescription': labels.itemRole,
        'aria-label': label,
        'aria-describedby': instructionsId,
        onBlur,
        onKeyDown: (event: React.KeyboardEvent) => {
            if (event.target === event.currentTarget) {
                onKeyDown(event);
            }
        },
        onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
            if (!isInteractiveTarget(event.target, event.currentTarget)) {
                onPointerDown(event);
            }
        },
        onDragStart: (event: React.DragEvent) => event.preventDefault(),
    };

    const renderMoveButton = (
        step: -1 | 1,
        icon: IconValue,
        actionLabel: string
    ) => {
        const isAtEnd = step === -1 ? isFirst : isLast;

        return (
            <StyledSortableAction
                {...slot('action')}
                type="button"
                aria-label={actionLabel}
                aria-disabled={isAtEnd || isDisabled || undefined}
                onClick={() => {
                    if (!isAtEnd && !isDisabled) {
                        onStep(step);
                    }
                }}
            >
                <IconSlot icon={icon} size="16" color="currentColor" />
            </StyledSortableAction>
        );
    };

    return (
        <StyledSortableItem
            {...slot('item')}
            ref={registerNode}
            $orientation={orientation}
            $variant={variant}
            $isLifted={isLifted}
        >
            <StyledSortableSurface
                {...slot('surface')}
                $variant={variant}
                $size={size}
                $isLifted={isLifted}
                $isWholeDraggable={isWholeDraggable}
                data-dragging={isLifted || undefined}
                {...wholeItemProps}
            >
                {showDragHandle && (
                    <StyledSortableHandle
                        {...slot('handle')}
                        type="button"
                        aria-label={labels.handle(label)}
                        aria-describedby={instructionsId}
                        aria-pressed={isLifted}
                        disabled={isDisabled}
                        onPointerDown={isDisabled ? undefined : onPointerDown}
                        onKeyDown={onKeyDown}
                        onBlur={onBlur}
                    >
                        <IconSlot
                            icon={dragHandleIcon}
                            size="20"
                            color="currentColor"
                        />
                    </StyledSortableHandle>
                )}
                <StyledSortableContent {...slot('content')}>
                    {children}
                </StyledSortableContent>
                {showMoveButtons && (
                    <StyledSortableActions
                        {...slot('actions')}
                        $isStacked={
                            orientation === 'vertical' && size === 'medium'
                        }
                    >
                        {renderMoveButton(
                            -1,
                            movePreviousIcon,
                            labels.movePrevious(label)
                        )}
                        {renderMoveButton(
                            1,
                            moveNextIcon,
                            labels.moveNext(label)
                        )}
                    </StyledSortableActions>
                )}
            </StyledSortableSurface>
        </StyledSortableItem>
    );
};

export default SortableItem;
