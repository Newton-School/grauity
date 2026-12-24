import { TagInputLabels, TagInputProps } from './types';

interface AddTagsOptions
    extends Pick<TagInputProps, 'maxTags' | 'validateTag'> {
    text: string;
    tags: string[];
    labels: Pick<TagInputLabels, 'duplicate' | 'limit'>;
}

interface AddTagsResult {
    tags: string[];
    added: string[];
    rejected: string[];
    error?: string;
}

export const hasTagSeparator = (text: string) => /[,\n\r\t]/.test(text);

const getTagError = (
    tag: string,
    tags: string[],
    { maxTags, validateTag, labels }: Omit<AddTagsOptions, 'text' | 'tags'>
) => {
    if (tags.some((item) => item.toLowerCase() === tag.toLowerCase())) {
        return labels.duplicate(tag);
    }
    if (maxTags !== undefined && tags.length >= maxTags) {
        return labels.limit(maxTags);
    }
    return validateTag?.(tag, tags);
};

export const addTags = ({
    text,
    tags,
    maxTags,
    validateTag,
    labels,
}: AddTagsOptions): AddTagsResult =>
    text
        .split(/[,\n\r\t]+/)
        .map((tag) => tag.trim())
        .filter(Boolean)
        .reduce<AddTagsResult>(
            (result, tag) => {
                const error = getTagError(tag, result.tags, {
                    maxTags,
                    validateTag,
                    labels,
                });
                if (error) {
                    return {
                        ...result,
                        rejected: [...result.rejected, tag],
                        error: result.error ?? error,
                    };
                }
                return {
                    ...result,
                    tags: [...result.tags, tag],
                    added: [...result.added, tag],
                };
            },
            { tags, added: [], rejected: [] }
        );
