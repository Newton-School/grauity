import React from 'react';

import { MORPH_ICONS } from './constants';

export type MorphIconName = keyof typeof MORPH_ICONS;

export type Segment = readonly [number, number, number, number];

export interface MorphIconProps
    extends Omit<React.SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
    name: MorphIconName;
    size?: number | string;
    color?: string;
    strokeWidth?: number;
    duration?: number;
    ariaLabel?: string;
}
