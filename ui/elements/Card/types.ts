import React from 'react';

import { type SlotProps } from '../../config';
import { SpacingValue } from '../Layout';
import { type CardSlot } from './config';

export type CardVariant = 'outlined' | 'elevated' | 'filled' | 'glass';

export interface CardProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'>,
        SlotProps<CardSlot> {
    variant?: CardVariant;
    padding?: SpacingValue;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    href?: string;
    target?: string;
    rel?: string;
    ariaLabel?: string;
    shouldTiltOnHover?: boolean;
}

export type CardSectionProps = React.HTMLAttributes<HTMLDivElement>;

export interface StyledCardProps {
    $variant: CardVariant;
    $padding: SpacingValue;
    $isInteractive: boolean;
    $shouldTiltOnHover: boolean;
}
