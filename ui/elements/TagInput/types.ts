import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { TextFieldProps } from '../Form/TextField';
import { IconValue } from '../Icon';
import { type TagInputSlot } from './config';

export interface TagInputLabels {
    list: string;
    added: (tags: string[]) => string;
    removed: (tag: string) => string;
    remove: (tag: string) => string;
    duplicate: (tag: string) => string;
    limit: (maxTags: number) => string;
}

export interface TagState {
    index: number;
    onRemove?: () => void;
}

export interface TagInputProps
    extends Omit<
            TextFieldProps,
            | 'type'
            | 'value'
            | 'onChange'
            | 'pattern'
            | 'min'
            | 'max'
            | 'step'
            | 'maxLength'
            | 'shouldEnforceMaxLength'
            | 'adornments'
        >,
        SlotProps<TagInputSlot> {
    value?: string[];
    defaultValue?: string[];
    onChange?: (tags: string[]) => void;
    maxTags?: number;
    validateTag?: (tag: string, tags: string[]) => string | undefined;
    tagColor?: ComponentColor | ((tag: string) => ComponentColor);
    renderTag?: (tag: string, state: TagState) => React.ReactNode;
    icon?: IconValue;
    removeIcon?: IconValue;
    labels?: Partial<TagInputLabels>;
}
