import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { SpacingValue } from '../Layout/types';
import { type SortableListSlot } from './config';

export type SortableListId = string | number;

export type SortableListOrientation = 'vertical' | 'horizontal';

export type SortableListVariant = 'raised' | 'divided' | 'plain';

export type SortableListSize = 'small' | 'medium';

export interface SortableListMove {
    from: number;
    to: number;
}

export interface SortableListPosition {
    label: string;
    position: number;
    total: number;
}

export interface SortableListLabels {
    handle: (label: string) => string;
    movePrevious: (label: string) => string;
    moveNext: (label: string) => string;
    itemRole: string;
    instructions: string;
    lifted: (position: SortableListPosition) => string;
    moved: (position: SortableListPosition) => string;
    dropped: (position: SortableListPosition) => string;
    cancelled: (position: SortableListPosition) => string;
}

export interface SortableItemState {
    index: number;
    isFirst: boolean;
    isLast: boolean;
    isDragging: boolean;
    isDisabled: boolean;
    move: (toIndex: number) => void;
}

export interface SortableListProps<T>
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        SlotProps<SortableListSlot> {
    items?: T[];
    defaultItems?: T[];
    getItemId: (item: T) => SortableListId;
    getItemLabel?: (item: T, index: number) => string;
    renderItem: (item: T, state: SortableItemState) => React.ReactNode;
    onReorder?: (items: T[], move: SortableListMove) => void;
    orientation?: SortableListOrientation;
    variant?: SortableListVariant;
    size?: SortableListSize;
    gap?: SpacingValue;
    showDragHandle?: boolean;
    dragHandleIcon?: IconValue;
    showMoveButtons?: boolean;
    movePreviousIcon?: IconValue;
    moveNextIcon?: IconValue;
    isItemDisabled?: (item: T, index: number) => boolean;
    isDisabled?: boolean;
    labels?: Partial<SortableListLabels>;
    ariaLabel?: string;
}

export interface SortableSlot {
    start: number;
    size: number;
    end: number;
}

export interface StyledSortableListProps {
    $orientation: SortableListOrientation;
    $variant: SortableListVariant;
}
