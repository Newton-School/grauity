import React, {
    forwardRef,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

import { Icon } from '../Icon';
import {
    StyledAvatar,
    StyledAvatarContent,
    StyledAvatarImage,
    StyledAvatarStatus,
} from './Avatar.styles';
import AvatarGroupContext from './AvatarGroupContext';
import { AVATAR_SIZE_MAPPING, AVATAR_STATUS_LABEL_MAPPING } from './constants';
import { AvatarProps } from './types';
import { getInitials } from './utils';

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
    const groupSize = useContext(AvatarGroupContext);
    const {
        src,
        name,
        size = groupSize ?? 'medium',
        status,
        statusLabel = AVATAR_STATUS_LABEL_MAPPING[status],
        ...rest
    } = props;

    const imageRef = useRef<HTMLImageElement>(null);
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const hasImage = Boolean(src) && src !== failedSrc;
    const initials = getInitials(name);

    useEffect(() => {
        const image = imageRef.current;
        if (image?.complete && image.naturalWidth === 0) {
            setFailedSrc(src);
        }
    }, [src]);

    const renderFallback = () =>
        initials || (
            <Icon
                name="person-filled"
                size={AVATAR_SIZE_MAPPING[size].iconSize}
                color="currentColor"
            />
        );

    return (
        <StyledAvatar
            ref={ref}
            role="img"
            aria-label={[name?.trim() || 'Avatar', status && statusLabel]
                .filter(Boolean)
                .join(', ')}
            $size={size}
            {...rest}
        >
            <StyledAvatarContent aria-hidden="true">
                {hasImage ? (
                    <StyledAvatarImage
                        ref={imageRef}
                        src={src}
                        alt=""
                        onError={() => setFailedSrc(src)}
                    />
                ) : (
                    renderFallback()
                )}
            </StyledAvatarContent>
            {status && (
                <StyledAvatarStatus
                    aria-hidden="true"
                    title={statusLabel}
                    $status={status}
                />
            )}
        </StyledAvatar>
    );
});

Avatar.displayName = 'Avatar';

export default Avatar;
