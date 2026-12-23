import React from 'react';
import { grauityIconName } from 'ui/core';

import { CardProps } from '../Card';

export type StatTileColor =
    | 'neutral'
    | 'brand'
    | 'success'
    | 'warning'
    | 'error'
    | 'yellow'
    | 'purple';

export type StatTileDirection = 'up' | 'down' | 'flat';

export interface StatTileChange {
    value: React.ReactNode;
    direction: StatTileDirection;
    color?: 'success' | 'error' | 'neutral';
}

export interface StatTileProps
    extends Omit<CardProps, 'children' | 'color' | 'ariaLabel'> {
    label: React.ReactNode;
    value?: React.ReactNode;
    change?: StatTileChange;
    helperText?: React.ReactNode;
    icon?: grauityIconName;
    color?: StatTileColor;
    isLoading?: boolean;
}

export interface StyledStatTileIconProps {
    $color: StatTileColor;
}

export interface StyledStatTileChangeProps {
    $color: StatTileChange['color'];
}
