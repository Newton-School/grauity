import React from 'react';

import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { useTagInputSlot } from './config';
import { StyledTag } from './TagInput.styles';

interface TagItemProps {
    tag: string;
    color: ComponentColor;
    isDisabled: boolean;
    removeIcon: IconValue;
    removeLabel: string;
    onRemove?: () => void;
}

const TagItem = ({
    tag,
    color,
    isDisabled,
    removeIcon,
    removeLabel,
    onRemove,
}: TagItemProps) => {
    const slot = useTagInputSlot();

    return (
        <StyledTag
            {...slot('tag')}
            size="large"
            variant={isDisabled ? 'disabled' : color}
            textColor={
                color === 'neutral' && !isDisabled
                    ? 'var(--text-emphasis-primary-default, #16191d)'
                    : undefined
            }
            dismissIcon={removeIcon}
            dismissLabel={removeLabel}
            onDismiss={onRemove}
        >
            {tag}
        </StyledTag>
    );
};

export default TagItem;
