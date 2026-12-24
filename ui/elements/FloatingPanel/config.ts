import { createConfigurable } from '../../config';

export type FloatingPanelSlot =
    | 'body'
    | 'button'
    | 'controls'
    | 'corner'
    | 'edge'
    | 'grip'
    | 'header'
    | 'surface'
    | 'title';

export const {
    configure: configureFloatingPanel,
    useSlot: useFloatingPanelSlot,
} = createConfigurable<FloatingPanelSlot>('FloatingPanel');
