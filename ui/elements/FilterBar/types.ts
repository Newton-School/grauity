import React from 'react';

export interface ActiveFilter {
    id: string;
    label: string;
}

export interface FilterBarProps extends React.HTMLAttributes<HTMLDivElement> {
    search?: React.ReactNode;
    children?: React.ReactNode;
    activeFilters?: ActiveFilter[];
    onRemoveFilter?: (id: string) => void;
    onClearAll?: () => void;
    label?: string;
}
