import { createConfigurable } from '../../config';

export type SearchFieldSlot = 'icon' | 'shortcut';

export const { configure: configureSearchField, useSlot: useSearchFieldSlot } =
    createConfigurable<SearchFieldSlot>('SearchField');
