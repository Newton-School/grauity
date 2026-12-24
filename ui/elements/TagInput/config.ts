import { createConfigurable } from '../../config';

export type TagInputSlot = 'box' | 'field' | 'list' | 'tag';

export const { configure: configureTagInput, useSlot: useTagInputSlot } =
    createConfigurable<TagInputSlot>('TagInput');
