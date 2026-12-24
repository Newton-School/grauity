import React from 'react';

import { RenderLink } from './types';

export const renderAnchor: RenderLink = ({ children, ...linkProps }) => (
    <a {...linkProps}>{children}</a>
);

export const getHiddenRange = (count: number, maxItems?: number) => {
    const visibleCount = Math.max(maxItems ?? count, 2);
    return count > visibleCount
        ? { start: 1, end: count - visibleCount + 1 }
        : null;
};
