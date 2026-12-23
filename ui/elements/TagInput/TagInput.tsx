import React, { forwardRef, useRef, useState } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import Chip from '../Chip';
import TextField from '../Form/TextField';
import VisuallyHidden from '../VisuallyHidden';
import { StyledTagInput, StyledTagInputList } from './TagInput.styles';
import { TagInputProps } from './types';
import { addTags, hasTagSeparator } from './utils';

const TagInput = forwardRef<HTMLInputElement, TagInputProps>((props, ref) => {
    const {
        value: valueProp,
        defaultValue = [],
        onChange,
        maxTags,
        validateTag,
        errorMessage,
        isDisabled = false,
        isReadOnly = false,
        autoComplete = 'off',
        className,
        style,
        onKeyDown,
        onPaste,
        ...rest
    } = props;
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(inputRef, ref);
    const [value, setTags] = useControllableState(
        valueProp,
        defaultValue,
        onChange
    );
    const tags = value ?? [];
    const [draft, setDraft] = useState('');
    const [error, setError] = useState<string>();
    const [announcement, setAnnouncement] = useState('');
    const isEditable = !isDisabled && !isReadOnly;

    const add = (text: string, remainder = '') => {
        const result = addTags({ text, tags, maxTags, validateTag });
        if (result.added.length > 0) {
            setTags(result.tags);
            setAnnouncement(`${result.added.join(', ')} added`);
        }
        setError(result.error);
        setDraft(
            remainder ||
                (result.rejected.length === 1 ? result.rejected[0] : '')
        );
    };

    const remove = (index: number) => {
        setTags(tags.filter((_, tagIndex) => tagIndex !== index));
        setAnnouncement(`${tags[index]} removed`);
        setError(undefined);
        inputRef.current?.focus();
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const text = event.target.value;
        const separatorIndex = text.lastIndexOf(',');
        if (separatorIndex >= 0) {
            add(
                text.slice(0, separatorIndex),
                text.slice(separatorIndex + 1).trim()
            );
        } else {
            setDraft(text);
            setError(undefined);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        onKeyDown?.(event);
        if (!isEditable || event.nativeEvent.isComposing) {
            return;
        }
        if (event.key === 'Enter' && draft.trim()) {
            event.preventDefault();
            add(draft);
        }
        if (
            event.key === 'Backspace' &&
            draft === '' &&
            tags.length > 0 &&
            !event.repeat
        ) {
            remove(tags.length - 1);
        }
    };

    const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
        onPaste?.(event);
        const text = event.clipboardData.getData('text');
        if (isEditable && hasTagSeparator(text)) {
            event.preventDefault();
            add(text, draft);
        }
    };

    return (
        <StyledTagInput className={className} style={style}>
            <TextField
                enterKeyHint="enter"
                {...rest}
                ref={mergedRef}
                value={draft}
                autoComplete={autoComplete}
                errorMessage={error ?? errorMessage}
                isDisabled={isDisabled}
                isReadOnly={isReadOnly}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
            />
            {tags.length > 0 && (
                <StyledTagInputList role="list" aria-label="Added items">
                    {tags.map((tag, index) => (
                        <li key={tag}>
                            <Chip
                                variant={isDisabled ? 'disabled' : 'brand'}
                                onDismiss={
                                    isReadOnly ? undefined : () => remove(index)
                                }
                            >
                                {tag}
                            </Chip>
                        </li>
                    ))}
                </StyledTagInputList>
            )}
            <VisuallyHidden role="status">{announcement}</VisuallyHidden>
        </StyledTagInput>
    );
});

TagInput.displayName = 'TagInput';

export default TagInput;
