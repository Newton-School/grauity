import React from 'react';

export interface ReadMoreProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onToggle'> {
    lines?: number;
    moreLabel?: string;
    lessLabel?: string;
    isExpanded?: boolean;
    defaultExpanded?: boolean;
    onToggle?: (isExpanded: boolean) => void;
}

export interface StyledReadMoreContentProps {
    $lines: number;
}
