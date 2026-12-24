import { createConfigurable } from '../../config';

export type MenuSlot =
    | 'checkbox'
    | 'divider'
    | 'footer'
    | 'group'
    | 'groupLabel'
    | 'header'
    | 'item'
    | 'itemContent'
    | 'itemDescription'
    | 'itemLabel'
    | 'itemTrailing'
    | 'shortcut';

export const { configure: configureMenu, useSlot: useMenuSlot } =
    createConfigurable<MenuSlot>('Menu');
