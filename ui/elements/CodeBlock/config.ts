import { createConfigurable } from '../../config';

export type CodeBlockSlot =
    | 'actions'
    | 'body'
    | 'custom'
    | 'empty'
    | 'floatingActions'
    | 'footer'
    | 'header'
    | 'headerIcon'
    | 'label'
    | 'language'
    | 'line'
    | 'lineText'
    | 'number'
    | 'pre'
    | 'section'
    | 'title';

export const { configure: configureCodeBlock, useSlot: useCodeBlockSlot } =
    createConfigurable<CodeBlockSlot>('CodeBlock');
