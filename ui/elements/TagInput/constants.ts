import { TextFieldSize } from '../Form/TextField/types';
import { TagInputLabels } from './types';

export const TAG_INPUT_LABELS: TagInputLabels = {
    list: 'Added items',
    added: (tags) => `${tags.join(', ')} added`,
    removed: (tag) => `${tag} removed`,
    remove: (tag) => `Remove ${tag}`,
    duplicate: (tag) => `"${tag}" is already in the list.`,
    limit: (maxTags) => `You can add up to ${maxTags}.`,
};

export const TAG_INPUT_SIZES: Record<
    TextFieldSize,
    { minHeight: number; tagHeight: number; fontSize: string; paddingX: number }
> = {
    small: { minHeight: 32, tagHeight: 24, fontSize: '14px', paddingX: 8 },
    medium: { minHeight: 40, tagHeight: 28, fontSize: '14px', paddingX: 12 },
    large: { minHeight: 48, tagHeight: 32, fontSize: '16px', paddingX: 16 },
    'extra-large': {
        minHeight: 56,
        tagHeight: 36,
        fontSize: '16px',
        paddingX: 16,
    },
};
