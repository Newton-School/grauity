import { createConfigurable } from '../../config';

export type CardSlot = 'action' | 'body' | 'footer' | 'header' | 'media';

export const { configure: configureCard, useSlot: useCardSlot } =
    createConfigurable<CardSlot>('Card');
