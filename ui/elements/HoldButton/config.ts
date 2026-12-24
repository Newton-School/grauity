import { createConfigurable } from '../../config';

export type HoldButtonSlot = 'fill' | 'label';

export const { configure: configureHoldButton, useSlot: useHoldButtonSlot } =
    createConfigurable<HoldButtonSlot>('HoldButton');
