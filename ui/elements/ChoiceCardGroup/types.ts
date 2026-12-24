import React from 'react';

import { type SlotProps } from '../../config';
import { IconPlacementProps } from '../../foundations';
import { IconValue } from '../Icon';
import { type ChoiceCardGroupSlot } from './config';

export type ChoiceCardStatus = 'success' | 'error' | 'warning';

export type ChoiceCardMarker = 'control' | 'letter' | 'number' | 'none';

export type ChoiceCardLayout = 'horizontal' | 'vertical';

export interface ChoiceCardOption {
    value: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: IconValue;
    media?: React.ReactNode;
    badge?: React.ReactNode;
    content?: React.ReactNode;
    isDisabled?: boolean;
    status?: ChoiceCardStatus;
    statusLabel?: React.ReactNode;
    statusIcon?: IconValue;
}

export interface ChoiceCardState {
    index: number;
    isSelected: boolean;
    isDisabled: boolean;
}

interface ChoiceCardGroupBaseProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'onChange' | 'defaultValue' | 'children'
        >,
        IconPlacementProps,
        SlotProps<ChoiceCardGroupSlot> {
    options: ChoiceCardOption[];
    name?: string;
    label?: string;
    ariaLabel?: string;
    columns?: number;
    layout?: ChoiceCardLayout;
    marker?: ChoiceCardMarker;
    renderOption?: (
        option: ChoiceCardOption,
        state: ChoiceCardState
    ) => React.ReactNode;
    isRequired?: boolean;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    helpMessage?: string;
    errorMessage?: string;
}

export interface SingleChoiceCardGroupProps extends ChoiceCardGroupBaseProps {
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}

export interface MultipleChoiceCardGroupProps extends ChoiceCardGroupBaseProps {
    multiple: true;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
}

export type ChoiceCardGroupProps =
    | SingleChoiceCardGroupProps
    | MultipleChoiceCardGroupProps;
