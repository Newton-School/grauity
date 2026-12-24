import { createConfigurable } from '../../config';

export type FilterBarSlot =
    | 'actions'
    | 'active'
    | 'chip'
    | 'chipName'
    | 'chips'
    | 'clear'
    | 'controls'
    | 'filters'
    | 'search'
    | 'sheet'
    | 'sheetActions';

export const { configure: configureFilterBar, useSlot: useFilterBarSlot } =
    createConfigurable<FilterBarSlot>('FilterBar');
