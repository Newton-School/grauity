import React from 'react';

export interface AnimatedNumberProps
    extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
    value: number | string;
    format?: Intl.NumberFormatOptions;
    locale?: string;
    formatValue?: (value: number | string) => string;
    prefix?: string;
    suffix?: string;
    duration?: number;
    stagger?: number;
    shouldAnimateOnMount?: boolean;
    ariaLabel?: string;
}
