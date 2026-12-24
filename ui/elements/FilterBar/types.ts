import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type FilterBarSlot } from './config';

export interface ActiveFilter {
    id: string;
    label: string;
    value?: React.ReactNode;
    icon?: IconValue;
}

export interface FilterBarLabels {
    clearAll: string;
    showResults: string;
    activeFilters: string;
    count: (count: number) => string;
    remove: (filter: ActiveFilter) => string;
}

export interface FilterBarProps
    extends React.HTMLAttributes<HTMLDivElement>,
        SlotProps<FilterBarSlot> {
    search?: React.ReactNode;
    children?: React.ReactNode;
    actions?: React.ReactNode;
    activeFilters?: ActiveFilter[];
    onRemoveFilter?: (id: string) => void;
    onClearAll?: () => void;
    renderActiveFilter?: (
        filter: ActiveFilter,
        onRemove?: () => void
    ) => React.ReactNode;
    label?: string;
    icon?: IconValue;
    removeIcon?: IconValue;
    labels?: Partial<FilterBarLabels>;
}

export interface FilterChipProps {
    filter: ActiveFilter;
    removeLabel: string;
    removeIcon: IconValue;
    onRemove?: () => void;
}
