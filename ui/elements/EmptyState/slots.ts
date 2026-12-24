import { createSlots } from '../../slots';

export type EmptyStateSlot =
    | 'actions'
    | 'orbit'
    | 'orbitBody'
    | 'orbitRing'
    | 'text';

export const { withSlots: withEmptyStateSlots, useSlot: useEmptyStateSlot } =
    createSlots<EmptyStateSlot>('EmptyState');
