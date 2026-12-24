import React from 'react';

import { type SlotProps } from '../../config';
import { type KbdSlot } from './config';

export type KbdSize = 'small' | 'medium';

export type KbdVariant = 'raised' | 'plain';

export type KbdPlatform = 'auto' | 'apple' | 'other';

export interface KbdKeyLabel {
    symbol?: React.ReactNode;
    word?: string;
}

export type KbdKeyLabels = Record<string, KbdKeyLabel>;

export interface KbdProps
    extends React.HTMLAttributes<HTMLElement>,
        SlotProps<KbdSlot> {
    children?: React.ReactNode;
    keys?: string[];
    size?: KbdSize;
    variant?: KbdVariant;
    separator?: React.ReactNode;
    platform?: KbdPlatform;
    keyLabels?: KbdKeyLabels;
    ariaLabel?: string;
    isListening?: boolean;
}

export interface StyledKbdProps {
    $size: KbdSize;
    $variant: KbdVariant;
}
