import { createConfigurable } from '../../config';

export type CommandPaletteSlot =
    | 'backButton'
    | 'badge'
    | 'closeButton'
    | 'closeIcon'
    | 'closeKey'
    | 'description'
    | 'empty'
    | 'footer'
    | 'group'
    | 'groupLabel'
    | 'header'
    | 'hint'
    | 'hints'
    | 'input'
    | 'label'
    | 'list'
    | 'loadingBar'
    | 'match'
    | 'overlay'
    | 'page'
    | 'pageName'
    | 'parent'
    | 'plainIcon'
    | 'row'
    | 'rowEnd'
    | 'rowText'
    | 'searchIcon'
    | 'skeletonRow';

export const {
    configure: configureCommandPalette,
    useSlot: useCommandPaletteSlot,
} = createConfigurable<CommandPaletteSlot>('CommandPalette');
