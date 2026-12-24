import React, { forwardRef, useRef, useState } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import { isComposing } from '../../helpers';
import { ErrorMessage } from '../Form/ErrorMessage';
import { HelpMessage } from '../Form/HelpMessage';
import { Label } from '../Form/Label';
import { useFieldMessages } from '../Form/useFieldMessages';
import { getDomProps } from '../Form/utils';
import { IconSlot } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import { configureTagInput, useTagInputSlot } from './config';
import { TAG_INPUT_LABELS } from './constants';
import {
    StyledTagInput,
    StyledTagInputBox,
    StyledTagInputField,
    StyledTagInputList,
} from './TagInput.styles';
import TagItem from './TagItem';
import { TagInputProps } from './types';
import { addTags, hasTagSeparator } from './utils';

const TagInput = forwardRef<HTMLInputElement, TagInputProps>((props, ref) => {
    const {
        id,
        name,
        label,
        placeholder,
        helpMessage,
        isRequired = false,
        size = 'medium',
        color = 'brand',
        tagColor = 'neutral',
        renderTag,
        icon,
        removeIcon = 'close',
        labels,
        autoFocus = false,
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
        onClick,
        onFocus,
        onBlur,
        'aria-describedby': describedBy,
        ...rest
    } = props;
    const slot = useTagInputSlot();

    const texts = { ...TAG_INPUT_LABELS, ...labels };
    const fieldId = id ?? name;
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
    const [isFocused, setIsFocused] = useState(false);
    const isEditable = !isDisabled && !isReadOnly;
    const shownError = error ?? errorMessage;
    const { helpMessageId, errorMessageId, ariaDescribedBy, ariaInvalid } =
        useFieldMessages({
            hasHelpMessage: !!helpMessage,
            hasErrorMessage: !!shownError,
            describedBy,
        });

    const add = (text: string, remainder = '') => {
        const result = addTags({
            text,
            tags,
            maxTags,
            validateTag,
            labels: texts,
        });
        if (result.added.length > 0) {
            setTags(result.tags);
            setAnnouncement(texts.added(result.added));
        }
        setError(result.error);
        setDraft(
            remainder ||
                (result.rejected.length === 1 ? result.rejected[0] : '')
        );
    };

    const remove = (index: number) => {
        setTags(tags.filter((_, tagIndex) => tagIndex !== index));
        setAnnouncement(texts.removed(tags[index]));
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
        if (!isEditable || isComposing(event)) {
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

    const renderItem = (tag: string, index: number) => {
        const onRemove = isReadOnly ? undefined : () => remove(index);

        return renderTag ? (
            renderTag(tag, { index, onRemove })
        ) : (
            <TagItem
                tag={tag}
                color={
                    typeof tagColor === 'function' ? tagColor(tag) : tagColor
                }
                isDisabled={isDisabled}
                removeIcon={removeIcon}
                removeLabel={texts.remove(tag)}
                onRemove={onRemove}
            />
        );
    };

    return (
        <StyledTagInput {...slot('root')} className={className} style={style}>
            {label && (
                <Label
                    name={fieldId}
                    isRequired={isRequired}
                    color={color === 'brand' ? 'primary' : color}
                >
                    {label}
                </Label>
            )}
            <StyledTagInputBox
                {...slot('box')}
                data-focused={isFocused || undefined}
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) {
                        event.preventDefault();
                        inputRef.current?.focus();
                    }
                }}
                $size={size}
                $color={color}
                $isDisabled={isDisabled}
                $isReadOnly={isReadOnly}
                $hasTags={tags.length > 0 && !icon}
            >
                <IconSlot
                    icon={icon}
                    size="20"
                    color="var(--text-emphasis-secondary-default, #5b6271)"
                />
                {tags.length > 0 && (
                    <StyledTagInputList
                        {...slot('list')}
                        role="list"
                        aria-label={texts.list}
                    >
                        {tags.map((tag, index) => (
                            <li key={tag}>{renderItem(tag, index)}</li>
                        ))}
                    </StyledTagInputList>
                )}
                <StyledTagInputField
                    {...slot('field')}
                    type="text"
                    enterKeyHint="enter"
                    aria-invalid={ariaInvalid}
                    aria-required={isRequired || undefined}
                    {...getDomProps(rest)}
                    aria-describedby={ariaDescribedBy}
                    ref={mergedRef}
                    id={fieldId}
                    value={draft}
                    placeholder={tags.length > 0 ? undefined : placeholder}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    disabled={isDisabled}
                    readOnly={isReadOnly}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    onClick={onClick}
                    onFocus={(event) => {
                        setIsFocused(true);
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setIsFocused(false);
                        onBlur?.(event);
                    }}
                />
            </StyledTagInputBox>
            {name &&
                tags.map((tag) => (
                    <input
                        key={tag}
                        type="hidden"
                        name={name}
                        value={tag}
                        disabled={isDisabled}
                    />
                ))}
            <HelpMessage id={helpMessageId}>{helpMessage}</HelpMessage>
            {shownError && (
                <ErrorMessage id={errorMessageId}>{shownError}</ErrorMessage>
            )}
            <VisuallyHidden role="status">{announcement}</VisuallyHidden>
        </StyledTagInput>
    );
});

TagInput.displayName = 'NSTagInput';

export default configureTagInput(TagInput);
