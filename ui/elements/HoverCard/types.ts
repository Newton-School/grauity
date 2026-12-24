import type { Placement } from '@floating-ui/dom';
import React from 'react';

import { type SlotProps } from '../../config';
import { type HoverCardSlot } from './config';

export interface HoverCardProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'content' | 'onToggle'>,
        SlotProps<HoverCardSlot> {
    children: React.ReactElement;
    content: React.ReactNode | (() => React.ReactNode);
    placement?: Placement;
    offset?: number;
    maxWidth?: string;
    openDelay?: number;
    closeDelay?: number;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onToggle?: (isOpen: boolean) => void;
    isDisabled?: boolean;
}

export interface UseHoverCardParams {
    trigger: HTMLElement | null;
    cardRef: React.RefObject<HTMLElement>;
    isOpen: boolean;
    isDisabled: boolean;
    openDelay: number;
    closeDelay: number;
    onChange: (isOpen: boolean) => void;
    cardProps: Pick<
        HoverCardProps,
        'onPointerEnter' | 'onPointerLeave' | 'onFocus' | 'onBlur'
    >;
}
