import classnames from 'classnames';
import React, { forwardRef } from 'react';

import { withDefaultProps } from '../../config';
import { getElementProps } from '../../helpers';
import { Icon, IconSlot } from '../Icon';
import { StyledButton } from './Button.styles';
import { ICON_BUTTON_SIZE_TO_ICON_SIZE_MAPPING } from './constants';
import { IconButtonProps } from './types';
import { getButtonElementProps } from './utils';

/**
 * An IconButton is a button that contains an icon.
 */
const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    (
        {
            variant = 'primary',
            color = 'brand',
            size = 'medium',
            icon = null,
            iconSize,
            className = '',
            disabled = false,
            loading = false,
            style = {},
            onClick = () => {},
            fullWidth,
            type = 'button',
            ariaLabel = '',
            tooltip = '',
            tabIndex = 0,
            onMouseEnter = () => {},
            onMouseLeave = () => {},
            buttonProps,
            showAnimationOnClick = true,
            as,
            href,
            target,
            rel,
            ...rest
        },
        ref
    ) => {
        const isDisabled = disabled || loading;

        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (isDisabled) {
                e.preventDefault();
                return;
            }
            onClick(e);
        };

        const classes = classnames(className);

        const computedIconSize =
            iconSize || ICON_BUTTON_SIZE_TO_ICON_SIZE_MAPPING[size];

        return (
            <StyledButton
                ref={ref}
                onClick={handleClick}
                className={classes}
                style={style}
                $isLoading={loading}
                $variant={variant}
                $color={color}
                $size={size}
                $fullWidth={fullWidth}
                role={as || href ? undefined : 'button'}
                aria-busy={loading || undefined}
                aria-label={
                    ariaLabel || (typeof icon === 'string' ? icon : undefined)
                }
                title={tooltip}
                {...getButtonElementProps({
                    as,
                    href,
                    target,
                    rel,
                    type,
                    tabIndex,
                    isDisabled,
                })}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                $isIconButton
                $showAnimationOnClick={showAnimationOnClick}
                {...buttonProps}
                data-testid="testid-iconbutton"
                {...(as ? rest : getElementProps(rest))}
            >
                {icon && !loading && (
                    <IconSlot
                        icon={icon}
                        color="inherit"
                        size={computedIconSize}
                    />
                )}
                {loading && (
                    <Icon
                        name="loading"
                        color="inherit"
                        size={computedIconSize}
                        loading={loading}
                    />
                )}
            </StyledButton>
        );
    }
);

export default withDefaultProps('IconButton', IconButton);
