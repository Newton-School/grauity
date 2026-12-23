import React, { createContext, forwardRef, useContext } from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { StyledSkeleton } from './Skeleton.styles';
import { SkeletonProps } from './types';

const SkeletonContext = createContext(false);

const SkeletonRoot = forwardRef<HTMLDivElement, SkeletonProps>(
    ({ label = 'Loading', children, ...rest }, ref) => {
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
                <StyledSkeleton ref={ref} {...rest}>
                    <VisuallyHidden role="status">{label}</VisuallyHidden>
                    <div aria-hidden="true">{children}</div>
                </StyledSkeleton>
            </SkeletonContext.Provider>
        );
    }
);

SkeletonRoot.displayName = 'Skeleton';

export default SkeletonRoot;
