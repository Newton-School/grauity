import React from 'react';

import { grauityIconName } from '../../core';

export interface ChoiceCardOption {
    value: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: grauityIconName;
    badge?: React.ReactNode;
    isDisabled?: boolean;
}

interface ChoiceCardGroupBaseProps
    extends Omit<
        React.HTMLAttributes<HTMLDivElement>,
        'onChange' | 'defaultValue' | 'children'
    > {
    options: ChoiceCardOption[];
    name?: string;
    label?: string;
    ariaLabel?: string;
    columns?: number;
    isRequired?: boolean;
    isDisabled?: boolean;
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
