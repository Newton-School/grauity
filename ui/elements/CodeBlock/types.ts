import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type CodeBlockSlot } from './config';

export type CodeBlockVariant = 'subtle' | 'inverted';

export interface CodeBlockSection {
    id?: string | number;
    code: string;
    label?: React.ReactNode;
    icon?: IconValue;
    color?: ComponentColor;
}

export interface CodeBlockProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'title' | 'children' | 'onCopy'
        >,
        SlotProps<CodeBlockSlot> {
    code?: string;
    sections?: CodeBlockSection[];
    title?: React.ReactNode;
    icon?: IconValue;
    language?: React.ReactNode;
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    variant?: CodeBlockVariant;
    showLineNumbers?: boolean;
    highlightedLines?: number[];
    isWrapped?: boolean;
    maxHeight?: string;
    renderCode?: (code: string, section: CodeBlockSection) => React.ReactNode;
    emptyStateMessage?: React.ReactNode;
    showCopyButton?: boolean;
    copyText?: string;
    copyButtonText?: string;
    copiedText?: string;
    copyFailedText?: string;
    copyIcon?: IconValue;
    copiedIcon?: IconValue;
    onCopy?: (isCopied: boolean) => void;
    ariaLabel?: string;
}

export interface StyledCodeBlockProps {
    $variant: CodeBlockVariant;
}

export interface StyledCodeLineProps {
    $isHighlighted: boolean;
}
