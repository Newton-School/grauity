import { createConfigurable } from '../../config';

export type ReadMoreSlot = 'content' | 'toggle';

export const { configure: configureReadMore, useSlot: useReadMoreSlot } =
    createConfigurable<ReadMoreSlot>('ReadMore');
