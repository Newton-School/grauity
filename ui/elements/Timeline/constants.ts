import { grauityIconName, grauityIconSizeName } from '../../core';
import { TypographyVariantType } from '../Typography/types';
import { TimelineSize, TimelineStatus } from './types';

export const LOADING_ITEMS_COUNT = 3;

export const TIMELINE_STATUS_LABELS: Record<TimelineStatus, string> = {
    completed: 'Completed',
    current: 'Current',
    pending: 'Pending',
    failed: 'Failed',
};

export const TIMELINE_STATUS_ICONS: Partial<
    Record<TimelineStatus, grauityIconName>
> = {
    completed: 'check',
    failed: 'close',
};

export const TIMELINE_SIZES: Record<
    TimelineSize,
    {
        railSize: number;
        circleSize: number;
        dotSize: number;
        iconSize: grauityIconSizeName;
        contentOffset: string;
        titleVariant: TypographyVariantType;
        textVariant: TypographyVariantType;
    }
> = {
    small: {
        railSize: 24,
        circleSize: 16,
        dotSize: 8,
        iconSize: '12',
        contentOffset: 'var(--spacing-3px, 3px)',
        titleVariant: 'paragraph-sb-p4',
        textVariant: 'paragraph-md-p4',
    },
    medium: {
        railSize: 32,
        circleSize: 24,
        dotSize: 10,
        iconSize: '16',
        contentOffset: 'var(--spacing-5px, 5px)',
        titleVariant: 'paragraph-sb-p3',
        textVariant: 'paragraph-md-p3',
    },
};
