import { createConfigurable } from '../../config';

export type StatusListSlot =
    | 'code'
    | 'description'
    | 'detail'
    | 'detailLabel'
    | 'detailValue'
    | 'details'
    | 'empty'
    | 'emptyDetail'
    | 'expand'
    | 'expandSpace'
    | 'header'
    | 'itemTitle'
    | 'label'
    | 'mark'
    | 'meta'
    | 'panel'
    | 'row'
    | 'rowHeader'
    | 'rows'
    | 'summary'
    | 'summaryBar'
    | 'summarySegment'
    | 'suffix'
    | 'text'
    | 'title'
    | 'toggle';

export const { configure: configureStatusList, useSlot: useStatusListSlot } =
    createConfigurable<StatusListSlot>('StatusList');
