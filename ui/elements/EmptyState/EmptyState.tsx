import React, { forwardRef } from 'react';

import { resetPointerTilt, trackPointerTilt } from '../../foundations';
import IconTile from '../IconTile';
import { Inline } from '../Layout';
import Typography from '../Typography';
import { configureEmptyState, useEmptyStateSlot } from './config';
import {
    EMPTY_STATE_COLOR_MAPPING,
    EMPTY_STATE_ICON_MAPPING,
    EMPTY_STATE_SIZE_MAPPING,
} from './constants';
import { StyledEmptyState, StyledEmptyStateText } from './EmptyState.styles';
import Orbit from './Orbit';
import { EmptyStateProps } from './types';

const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>((props, ref) => {
    const {
        title,
        description,
        variant = 'default',
        icon = EMPTY_STATE_ICON_MAPPING[variant],
        color = EMPTY_STATE_COLOR_MAPPING[variant],
        illustration,
        actions,
        size = 'medium',
        shouldFollowPointer = true,
        onPointerMove,
        onPointerLeave,
        ...rest
    } = props;
    const slot = useEmptyStateSlot();

    const { titleVariant, descriptionVariant } = EMPTY_STATE_SIZE_MAPPING[size];

    const renderIcon = () => {
        if (!icon) {
            return null;
        }
        return size === 'small' ? (
            <IconTile icon={icon} color={color} />
        ) : (
            <Orbit color={color}>
                <IconTile
                    icon={icon}
                    color={color}
                    size="extra-large"
                    variant="raised"
                />
            </Orbit>
        );
    };

    return (
        <StyledEmptyState
            {...slot('root')}
            ref={ref}
            $size={size}
            {...rest}
            onPointerMove={(event) => {
                onPointerMove?.(event);
                if (shouldFollowPointer) {
                    trackPointerTilt(event);
                }
            }}
            onPointerLeave={(event) => {
                onPointerLeave?.(event);
                if (shouldFollowPointer) {
                    resetPointerTilt(event);
                }
            }}
        >
            {illustration ?? renderIcon()}
            <StyledEmptyStateText {...slot('text')}>
                <Typography as="p" variant={titleVariant}>
                    {title}
                </Typography>
                {description && (
                    <Typography
                        as="div"
                        variant={descriptionVariant}
                        color="var(--text-emphasis-secondary-default, #5b6271)"
                    >
                        {description}
                    </Typography>
                )}
            </StyledEmptyStateText>
            {actions && <Inline justify="center">{actions}</Inline>}
        </StyledEmptyState>
    );
});

EmptyState.displayName = 'NSEmptyState';

export default configureEmptyState(EmptyState);
