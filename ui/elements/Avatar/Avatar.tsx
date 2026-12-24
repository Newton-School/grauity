import React, {
    forwardRef,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

import { IconSlot } from '../Icon';
import {
    StyledAvatar,
    StyledAvatarContent,
    StyledAvatarImage,
    StyledAvatarStatus,
} from './Avatar.styles';
import AvatarGroupContext from './AvatarGroupContext';
import { configureAvatar, useAvatarSlot } from './config';
import { AVATAR_SIZE_MAPPING, AVATAR_STATUS_LABEL_MAPPING } from './constants';
import { AvatarProps } from './types';
import { getColorFromName, getInitials } from './utils';

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
    const slot = useAvatarSlot();

    const groupSize = useContext(AvatarGroupContext);
    const {
        src,
        name,
        initials = getInitials(name),
        icon = 'person-filled',
        fallbackLabel = 'Avatar',
        color = 'auto',
        shape = 'circle',
        size = groupSize ?? 'medium',
        status,
        statusLabel = AVATAR_STATUS_LABEL_MAPPING[status],
        ...rest
    } = props;

    const imageRef = useRef<HTMLImageElement>(null);
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const hasImage = Boolean(src) && src !== failedSrc;
    const contentColor = color === 'auto' ? getColorFromName(name) : color;

    useEffect(() => {
        const image = imageRef.current;
        if (image?.complete && image.naturalWidth === 0) {
            setFailedSrc(src);
        }
    }, [src]);

    const renderFallback = () =>
        initials || (
            <IconSlot
                icon={icon}
                size={AVATAR_SIZE_MAPPING[size].iconSize}
                color="currentColor"
            />
        );

    return (
        <StyledAvatar
            {...slot('root')}
            ref={ref}
            role="img"
            aria-label={[name?.trim() || fallbackLabel, status && statusLabel]
                .filter(Boolean)
                .join(', ')}
            $size={size}
            $shape={shape}
            {...rest}
        >
            <StyledAvatarContent
                {...slot('content')}
                aria-hidden="true"
                $color={contentColor}
            >
                {hasImage ? (
                    <StyledAvatarImage
                        {...slot('image')}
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
                    {...slot('status')}
                    aria-hidden="true"
                    title={statusLabel}
                    $status={status}
                />
            )}
        </StyledAvatar>
    );
});

Avatar.displayName = 'NSAvatar';

export default configureAvatar(Avatar);
