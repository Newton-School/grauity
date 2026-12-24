import { createConfigurable } from '../../config';

export type SplitterSlot =
    | 'grip'
    | 'handle'
    | 'panel'
    | 'separator'
    | 'gutter'
    | 'step'
    | 'steps';

export const { configure: configureSplitter, useSlot: useSplitterSlot } =
    createConfigurable<SplitterSlot>('Splitter');
