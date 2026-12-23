import React from 'react';

export interface VisuallyHiddenProps
    extends Omit<React.AllHTMLAttributes<HTMLElement>, 'as'> {
    as?: React.ElementType;
    isFocusable?: boolean;
}

export interface StyledVisuallyHiddenProps {
    $isFocusable: boolean;
}
