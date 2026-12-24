import React from 'react';

import { type SlotProps } from '../../config';
import { ButtonColors } from '../Button/types';
import { IconValue } from '../Icon';
import { type ReadMoreSlot } from './config';

export interface ReadMoreToggleProps {
    isExpanded: boolean;
    toggle: () => void;
    contentId: string;
}

export interface ReadMoreProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onToggle' | 'color'>,
        SlotProps<ReadMoreSlot> {
    lines?: number;
    showFade?: boolean;
    moreText?: string;
    lessText?: string;
    moreIcon?: IconValue;
    lessIcon?: IconValue;
    color?: ButtonColors;
    isExpanded?: boolean;
    defaultExpanded?: boolean;
    onToggle?: (isExpanded: boolean) => void;
    renderToggle?: (props: ReadMoreToggleProps) => React.ReactNode;
}

export interface StyledReadMoreContentProps {
    $lines: number;
    $showFade: boolean;
}
