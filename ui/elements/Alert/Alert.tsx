import React, { forwardRef, useId } from 'react';

import { withDefaultProps } from '../../config';
import {
    getAlertBannerColors,
    getAlertIconName,
    getButtonColorFromAlertBannerTypeVariant,
    getButtonVariantFromAlertBannerTypeVariant,
} from '../AlertBanner/utils';
import Button from '../Button';
import ButtonGroup from '../Button/ButtonGroup';
import IconButton from '../Button/IconButton';
import { Icon } from '../Icon';
import {
    StyledAlertBody,
    StyledAlertContainer,
    StyledAlertContent,
    StyledAlertDescription,
    StyledAlertTitle,
} from './Alert.styles';
import { AlertProps } from './types';

/**
 * An alert component is used to display important messages to the user.
 */
const Alert = forwardRef<HTMLDivElement, AlertProps>(
    (
        {
            type = 'default',
            variant = 'primary',
            icon = null,
            iconSize = '20',
            alignItems = 'start',
            title = '',
            description = '',
            top = null,
            bottom = null,
            left = null,
            right = null,
            position = 'static',
            onClose,
            showCloseButton = false,
            closeLabel = 'Close',
            actionButtons = [],
            inlineButtons = false,
            maxWidth = '440px',
            className = '',
            style,
            ...rest
        },
        ref
    ) => {
        const id = useId();
        const iconName = getAlertIconName(icon, variant);
        const { iconColor, textColor, backgroundColor, borderColor } =
            getAlertBannerColors(variant, type);

        const hasButtonGroup =
            !!actionButtons.length ||
            (showCloseButton && alignItems === 'start');

        return (
            <StyledAlertContainer
                $alignItems={alignItems}
                $position={position}
                $top={top}
                $bottom={bottom}
                $left={left}
                $right={right}
                $backgroundColor={backgroundColor}
                $borderColor={borderColor}
                ref={ref}
                role="alert"
                aria-labelledby={title ? `alert-title-${id}` : undefined}
                aria-describedby={
                    description ? `alert-description-${id}` : undefined
                }
                $maxWidth={maxWidth}
                className={className}
                style={style}
                {...rest}
            >
                {iconName && (
                    <Icon
                        name={iconName}
                        color={iconColor || 'inherit'}
                        size={iconSize}
                    />
                )}
                <StyledAlertBody
                    $inlineButtons={inlineButtons}
                    $alignItems={alignItems}
                >
                    <StyledAlertContent>
                        {title && (
                            <StyledAlertTitle
                                $textColor={textColor}
                                id={`alert-title-${id}`}
                            >
                                {title}
                            </StyledAlertTitle>
                        )}
                        {description && (
                            <StyledAlertDescription
                                $alignItems={alignItems}
                                $textColor={textColor}
                                id={`alert-description-${id}`}
                            >
                                {description}
                            </StyledAlertDescription>
                        )}
                    </StyledAlertContent>
                    {hasButtonGroup && (
                        <ButtonGroup>
                            {actionButtons.map((button, index) => (
                                <Button
                                    {...button}
                                    key={`${button.variant}-${index}`}
                                >
                                    {button.children}
                                </Button>
                            ))}
                        </ButtonGroup>
                    )}
                </StyledAlertBody>
                {showCloseButton && (
                    <IconButton
                        icon="close"
                        variant={getButtonVariantFromAlertBannerTypeVariant(
                            variant,
                            type
                        )}
                        color={getButtonColorFromAlertBannerTypeVariant(
                            variant,
                            type
                        )}
                        onClick={onClose}
                        size="small"
                        ariaLabel={closeLabel}
                    />
                )}
            </StyledAlertContainer>
        );
    }
);

export default withDefaultProps('Alert', Alert);
