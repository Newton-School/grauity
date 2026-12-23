import { grauityIconSizeName } from '../../core';
import { SegmentedControlSize } from './types';

export const SEGMENTED_CONTROL_SIZES: Record<
    SegmentedControlSize,
    {
        height: number;
        padding: number;
        fontSize: string;
        iconSize: grauityIconSizeName;
    }
> = {
    small: {
        height: 32,
        padding: 8,
        fontSize: 'var(--font-size-12px, 12px)',
        iconSize: '16',
    },
    medium: {
        height: 40,
        padding: 12,
        fontSize: 'var(--font-size-14px, 14px)',
        iconSize: '20',
    },
    large: {
        height: 48,
        padding: 16,
        fontSize: 'var(--font-size-16px, 16px)',
        iconSize: '20',
    },
};
