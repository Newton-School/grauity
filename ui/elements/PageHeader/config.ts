import { createConfigurable } from '../../config';

export type PageHeaderSlot =
    | 'actions'
    | 'description'
    | 'heading'
    | 'intro'
    | 'main'
    | 'meta'
    | 'tabs'
    | 'text'
    | 'title';

export const { configure: configurePageHeader, useSlot: usePageHeaderSlot } =
    createConfigurable<PageHeaderSlot>('PageHeader');
