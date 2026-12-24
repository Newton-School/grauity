import { FilterBarLabels } from './types';

export const FILTER_BAR_LABELS: FilterBarLabels = {
    clearAll: 'Clear all',
    showResults: 'Show results',
    activeFilters: 'Applied filters',
    count: (count) => `${count} ${count === 1 ? 'filter' : 'filters'} applied`,
    remove: ({ label, value }) =>
        typeof value === 'string'
            ? `Remove ${label}: ${value}`
            : `Remove ${label}`,
};
