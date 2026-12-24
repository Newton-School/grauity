import { createConfigurable } from '../../config';

export type EmptyStateSlot = 'orbit' | 'orbitBody' | 'orbitRing' | 'text';

export const { configure: configureEmptyState, useSlot: useEmptyStateSlot } =
    createConfigurable<EmptyStateSlot>('EmptyState');
