import { createConfigurable } from '../../config';

export type TreeViewSlot =
    | 'actions'
    | 'badge'
    | 'checkbox'
    | 'content'
    | 'end'
    | 'icon'
    | 'label'
    | 'retry'
    | 'row'
    | 'status'
    | 'surface'
    | 'toggle';

export const { configure: configureTreeView, useSlot: useTreeViewSlot } =
    createConfigurable<TreeViewSlot>('TreeView');
