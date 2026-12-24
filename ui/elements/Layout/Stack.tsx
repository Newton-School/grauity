import React, { forwardRef } from 'react';

import { withDefaultProps } from '../../config';
import { StyledStack } from './Layout.styles';
import { StackProps } from './types';

const Stack = forwardRef<HTMLElement, StackProps>(
    (
        { gap = '16px', align = 'stretch', justify = 'start', ...rest },
        ref: React.Ref<any>
    ) => (
        <StyledStack
            data-slot="stack"
            ref={ref}
            $gap={gap}
            $align={align}
            $justify={justify}
            {...rest}
        />
    )
);

Stack.displayName = 'NSStack';

export default withDefaultProps('Stack', Stack);
