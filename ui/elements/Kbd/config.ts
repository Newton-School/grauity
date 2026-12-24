import { createConfigurable } from '../../config';

export type KbdSlot = 'key' | 'separator';

export const { configure: configureKbd, useSlot: useKbdSlot } =
    createConfigurable<KbdSlot>('Kbd');
