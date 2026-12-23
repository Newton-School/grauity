import React, { Children, forwardRef } from 'react';

import {
    StyledAvatar,
    StyledAvatarContent,
    StyledAvatarGroup,
} from './Avatar.styles';
import AvatarGroupContext from './AvatarGroupContext';
import { AvatarGroupProps } from './types';

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
    (props, ref) => {
        const { max, size = 'medium', ariaLabel, children, ...rest } = props;

        const avatars = Children.toArray(children);
        const visibleCount = Math.max(0, max ?? avatars.length);
        const hiddenCount = Math.max(0, avatars.length - visibleCount);

        return (
            <AvatarGroupContext.Provider value={size}>
                <StyledAvatarGroup
                    ref={ref}
                    role="group"
                    aria-label={ariaLabel}
                    {...rest}
                >
                    {avatars.slice(0, visibleCount)}
                    {hiddenCount > 0 && (
                        <StyledAvatar
                            role="img"
                            aria-label={`${hiddenCount} more`}
                            $size={size}
                        >
                            <StyledAvatarContent aria-hidden="true">
                                +{hiddenCount}
                            </StyledAvatarContent>
                        </StyledAvatar>
                    )}
                </StyledAvatarGroup>
            </AvatarGroupContext.Provider>
        );
    }
);

AvatarGroup.displayName = 'AvatarGroup';

export default AvatarGroup;
