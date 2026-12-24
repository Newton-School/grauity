import { createConfigurable } from '../../config';

export type TextDiffSlot =
    | 'header'
    | 'title'
    | 'stats'
    | 'body'
    | 'column'
    | 'columnLabel'
    | 'change'
    | 'removed'
    | 'added'
    | 'line'
    | 'lineMark'
    | 'lineText'
    | 'changeActions'
    | 'footer'
    | 'progress'
    | 'actions';

export const { configure: configureTextDiff, useSlot: useTextDiffSlot } =
    createConfigurable<TextDiffSlot>('TextDiff');
