import React, { forwardRef } from 'react';

import { VisuallyHiddenProps } from './types';
import { StyledVisuallyHidden } from './VisuallyHidden.styles';

const VisuallyHidden = forwardRef<HTMLElement, VisuallyHiddenProps>(
    ({ isFocusable = false, ...rest }, ref: React.Ref<any>) => (
        <StyledVisuallyHidden ref={ref} $isFocusable={isFocusable} {...rest} />
    )
);

VisuallyHidden.displayName = 'NSVisuallyHidden';

export default VisuallyHidden;
