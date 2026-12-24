import React, { createContext, forwardRef, useContext } from 'react';

import { withDefaultProps } from '../../config';
import VisuallyHidden from '../VisuallyHidden';
import { StyledSkeleton } from './Skeleton.styles';
import { SkeletonProps } from './types';

const SkeletonContext = createContext(false);

const SkeletonRoot = forwardRef<HTMLDivElement, SkeletonProps>(
    ({ label = 'Loading', animation = 'shimmer', children, ...rest }, ref) => {
        const isNested = useContext(SkeletonContext);

        if (isNested) {
            return (
                <div ref={ref} {...rest}>
                    {children}
                </div>
            );
        }

        return (
            <SkeletonContext.Provider value>
                <StyledSkeleton
                    data-slot="skeleton"
                    ref={ref}
                    $animation={animation}
                    {...rest}
                >
                    <VisuallyHidden role="status">{label}</VisuallyHidden>
                    <div aria-hidden="true">{children}</div>
                </StyledSkeleton>
            </SkeletonContext.Provider>
        );
    }
);

SkeletonRoot.displayName = 'NSSkeleton';

export default withDefaultProps('Skeleton', SkeletonRoot);
