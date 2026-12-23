import React from 'react';

import { SpacingValue } from '../Layout';

export type CardVariant = 'outlined' | 'elevated' | 'filled';

export interface CardProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'> {
    variant?: CardVariant;
    padding?: SpacingValue;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    href?: string;
    target?: string;
    rel?: string;
    ariaLabel?: string;
}

export type CardSectionProps = React.HTMLAttributes<HTMLDivElement>;

export interface StyledCardProps {
    $variant: CardVariant;
    $padding: SpacingValue;
    $isInteractive: boolean;
}
