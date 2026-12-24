import { createConfigurable } from '../../config';

export type AsyncStatePart = 'spinner';

export const { configure: configureAsyncState, useSlot: useAsyncStateSlot } =
    createConfigurable<AsyncStatePart>('AsyncState');
