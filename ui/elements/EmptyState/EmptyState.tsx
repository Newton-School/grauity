import React, { forwardRef } from 'react';

import { Icon } from '../Icon';
import { Inline } from '../Layout';
import Typography from '../Typography';
import {
    EMPTY_STATE_ICON_MAPPING,
    EMPTY_STATE_SIZE_MAPPING,
} from './constants';
import {
    StyledEmptyState,
    StyledEmptyStateIcon,
    StyledEmptyStateText,
} from './EmptyState.styles';
import { EmptyStateProps } from './types';

const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>((props, ref) => {
    const {
        title,
        description,
        variant = 'default',
        icon = EMPTY_STATE_ICON_MAPPING[variant],
        illustration,
        actions,
        size = 'medium',
        ...rest
    } = props;

    const { iconSize, titleVariant, descriptionVariant } =
        EMPTY_STATE_SIZE_MAPPING[size];

    return (
        <StyledEmptyState ref={ref} $size={size} {...rest}>
            {illustration}
            {!illustration && icon && (
                <StyledEmptyStateIcon $size={size} $variant={variant}>
                    <Icon name={icon} size={iconSize} color="currentColor" />
                </StyledEmptyStateIcon>
            )}
            <StyledEmptyStateText>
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

EmptyState.displayName = 'EmptyState';

export default EmptyState;
