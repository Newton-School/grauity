import { createSlots } from '../../slots';

export type HoldButtonSlot = 'fill' | 'text';

export const { withSlots: withHoldButtonSlots, useSlot: useHoldButtonSlot } =
    createSlots<HoldButtonSlot>('HoldButton');
