import { createConfigurable } from '../../config';

export type HoverCardSlot = 'root';

export const { configure: configureHoverCard, useSlot: useHoverCardSlot } =
    createConfigurable<HoverCardSlot>('HoverCard');
