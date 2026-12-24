import { CornerStyle, Density, RadiusScale } from './types';

export const DENSITY_SCALES: Record<Density, number> = {
    compact: 0.8,
    comfortable: 1,
    spacious: 1.2,
};

export const RADIUS_SCALES: Record<RadiusScale, number> = {
    none: 0,
    small: 0.5,
    medium: 1,
    large: 1.5,
};

export const CALM_LOOPS: Record<string, string> = {
    '--motion-spin': '3200ms linear',
    '--motion-shimmer': '3200ms ease-in-out',
};

export const CORNER_SHAPES: Record<CornerStyle, string> = {
    round: 'round',
    squircle: 'superellipse(1.5)',
};
