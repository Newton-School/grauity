import React, { Children, forwardRef } from 'react';

import {
    StyledAvatar,
    StyledAvatarContent,
    StyledAvatarGroup,
} from './Avatar.styles';
import AvatarGroupContext from './AvatarGroupContext';
import { configureAvatarGroup, useAvatarGroupSlot } from './config';
import { AvatarGroupProps } from './types';

const getDefaultMoreLabel = (hiddenCount: number) => `${hiddenCount} more`;

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
    (props, ref) => {
        const {
            max,
            size = 'medium',
            ariaLabel,
            renderMore,
            getMoreLabel = getDefaultMoreLabel,
            children,
            ...rest
        } = props;
        const slot = useAvatarGroupSlot();

        const avatars = Children.toArray(children);
        const visibleCount = Math.max(0, max ?? avatars.length);
        const hiddenCount = Math.max(0, avatars.length - visibleCount);

        return (
            <AvatarGroupContext.Provider value={size}>
                <StyledAvatarGroup
                    {...slot('root')}
                    ref={ref}
                    role="group"
                    aria-label={ariaLabel}
                    $size={size}
                    {...rest}
                >
                    {avatars.slice(0, visibleCount)}
                    {hiddenCount > 0 && renderMore?.(hiddenCount)}
                    {hiddenCount > 0 && !renderMore && (
                        <StyledAvatar
                            {...slot('avatar')}
                            role="img"
                            aria-label={getMoreLabel(hiddenCount)}
                            $size={size}
                        >
                            <StyledAvatarContent
                                {...slot('content')}
                                aria-hidden="true"
                            >
                                +{hiddenCount}
                            </StyledAvatarContent>
                        </StyledAvatar>
                    )}
                </StyledAvatarGroup>
            </AvatarGroupContext.Provider>
        );
    }
);

AvatarGroup.displayName = 'NSAvatarGroup';

export default configureAvatarGroup(AvatarGroup);
