import { ComponentColor } from '../../foundations';
import { ProgressBarColor, ProgressBarSize, ProgressBarVariant } from './types';

export const PROGRESS_BAR_HEIGHT_MAPPING: Record<ProgressBarSize, number> = {
    small: 4,
    medium: 8,
    large: 12,
};

export const PROGRESS_WAVE_MAPPING: Record<
    ProgressBarSize,
    { stroke: number; amplitude: number; wavelength: number }
> = {
    small: { stroke: 3, amplitude: 3, wavelength: 26 },
    medium: { stroke: 5, amplitude: 4, wavelength: 36 },
    large: { stroke: 7, amplitude: 6, wavelength: 48 },
};

type RadialVariant = Extract<
    ProgressBarVariant,
    'ring' | 'dial' | 'gauge' | 'liquid'
>;

export const RADIAL_VARIANTS: ProgressBarVariant[] = [
    'ring',
    'dial',
    'gauge',
    'liquid',
];

export const PROGRESS_RADIAL_MAPPING: Record<
    RadialVariant,
    Record<
        ProgressBarSize,
        { diameter: number; stroke: number; fontSize: number }
    >
> = {
    ring: {
        small: { diameter: 40, stroke: 4, fontSize: 11 },
        medium: { diameter: 72, stroke: 7, fontSize: 16 },
        large: { diameter: 112, stroke: 10, fontSize: 24 },
    },
    dial: {
        small: { diameter: 64, stroke: 2, fontSize: 14 },
        medium: { diameter: 112, stroke: 3, fontSize: 24 },
        large: { diameter: 168, stroke: 4, fontSize: 36 },
    },
    gauge: {
        small: { diameter: 96, stroke: 8, fontSize: 16 },
        medium: { diameter: 144, stroke: 12, fontSize: 26 },
        large: { diameter: 200, stroke: 16, fontSize: 38 },
    },
    liquid: {
        small: { diameter: 56, stroke: 3, fontSize: 14 },
        medium: { diameter: 96, stroke: 4, fontSize: 22 },
        large: { diameter: 144, stroke: 5, fontSize: 32 },
    },
};

export const PROGRESS_BAR_COLOR_MAPPING: Record<ProgressBarColor, string> = {
    brand: 'var(--bg-emphasis-brand-default, #0673f9)',
    success: 'var(--bg-emphasis-success-default, #009965)',
    warning: 'var(--bg-emphasis-warning-default, #f37216)',
    error: 'var(--bg-emphasis-error-default, #d22d3a)',
    yellow: 'var(--bg-emphasis-yellow-default, #f59700)',
    purple: 'var(--bg-emphasis-purple-default, #6138d3)',
};

export const PART_COLORS: ComponentColor[] = [
    'brand',
    'yellow',
    'purple',
    'success',
    'neutral',
];

export const DEFAULT_SEGMENTS = 10;

export const DEFAULT_TICKS = 48;
