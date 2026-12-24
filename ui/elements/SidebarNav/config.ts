import { createConfigurable } from '../../config';

export type SidebarNavSlot =
    | 'badge'
    | 'chevron'
    | 'dot'
    | 'footer'
    | 'groupHeader'
    | 'initial'
    | 'item'
    | 'label'
    | 'list'
    | 'row'
    | 'toggle';

export const { configure: configureSidebarNav, useSlot: useSidebarNavSlot } =
    createConfigurable<SidebarNavSlot>('SidebarNav');
