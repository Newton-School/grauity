import { createConfigurable } from '../../config';

export type RevealListSlot =
    | 'actions'
    | 'body'
    | 'content'
    | 'count'
    | 'header'
    | 'item'
    | 'itemHeader'
    | 'itemTitle'
    | 'items'
    | 'meta'
    | 'next'
    | 'nextMain'
    | 'nextText'
    | 'preview'
    | 'stack'
    | 'stackCard'
    | 'title';

export const { configure: configureRevealList, useSlot: useRevealListSlot } =
    createConfigurable<RevealListSlot>('RevealList');
