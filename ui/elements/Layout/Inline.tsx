import React, { forwardRef } from 'react';

import { StyledInline } from './Layout.styles';
import { InlineProps } from './types';

const Inline = forwardRef<HTMLElement, InlineProps>(
    (
        { gap = '8px', align = 'center', justify = 'start', ...rest },
        ref: React.Ref<any>
    ) => (
        <StyledInline
            ref={ref}
            $gap={gap}
            $align={align}
            $justify={justify}
            {...rest}
        />
    )
);

Inline.displayName = 'Inline';

export default Inline;
