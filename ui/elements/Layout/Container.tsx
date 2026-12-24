import React, { forwardRef } from 'react';

import { withDefaultProps } from '../../config';
import { StyledContainer } from './Layout.styles';
import { ContainerProps } from './types';

const Container = forwardRef<HTMLElement, ContainerProps>(
    (
        { maxWidth = 'none', padding = '0px', isCentered = true, ...rest },
        ref: React.Ref<any>
    ) => (
        <StyledContainer
            data-slot="container"
            ref={ref}
            $maxWidth={maxWidth}
            $padding={padding}
            $isCentered={isCentered}
            {...rest}
        />
    )
);

Container.displayName = 'NSContainer';

export default withDefaultProps('Container', Container);
