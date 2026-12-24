import { createConfigurable } from '../../config';

export type SortableListSlot =
    | 'action'
    | 'actions'
    | 'content'
    | 'handle'
    | 'item'
    | 'items'
    | 'surface'
    | 'track'
    | 'well';

export const {
    configure: configureSortableList,
    useSlot: useSortableListSlot,
} = createConfigurable<SortableListSlot>('SortableList');
