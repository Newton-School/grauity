import React from 'react';

import { ComponentColor } from '../../foundations';
import { IconValue, IconVariant } from '../Icon';

export type IconTileSize = 'small' | 'medium' | 'large' | 'extra-large';

export type IconTileVariant = 'subtle' | 'solid' | 'raised';

export type IconTileShape = 'square' | 'circle';

export interface IconTileProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color' | 'children'> {
    icon: IconValue;
    color?: ComponentColor;
    size?: IconTileSize;
    variant?: IconTileVariant;
    shape?: IconTileShape;
    iconVariant?: IconVariant;
}

export interface StyledIconTileProps {
    $color: ComponentColor;
    $size: IconTileSize;
    $variant: IconTileVariant;
    $shape: IconTileShape;
}
