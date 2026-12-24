import classnames from 'classnames';
import React, { forwardRef, useId } from 'react';

import { withDefaultProps } from '../../config';
import { Icon, IconSlot } from '../Icon';
import { StyledButton, StyledButtonContent } from './Button.styles';
import { ButtonColors, ButtonProps } from './types';
import { getButtonElementProps } from './utils';

/**
 * A Button is a component that is used to trigger an action.
 * It can contain text and an icon, or only text.
 *
 * To create an icon button, checkout the IconButton component.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
    const {
        variant = 'primary',
        color = 'brand',
        size = 'medium',
        icon = null,
        iconSize = '20',
        iconPosition = 'left',
        className = '',
        disabled = false,
        loading = false,
        style = {},
        onClick = () => {},
        fullWidth = false,
        type = 'button',
        ariaLabel = undefined,
        tooltip = '',
        tabIndex = 0,
        onMouseEnter = () => {},
        onMouseLeave = () => {},
        children = '',
        buttonProps,
        showAnimationOnClick = true,
        as,
        href,
        target,
        rel,
        ...rest
    } = props;

    const isButtonDisabled = disabled || loading;
    const classes = classnames(className);
    const id = useId();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (isButtonDisabled) {
            e.preventDefault();
            return;
        }
        onClick(e);
    };

    return (
        <StyledButton
            ref={ref}
            onClick={handleClick}
            className={classes}
            style={style}
            $isLoading={loading}
            $variant={variant}
            $color={color as ButtonColors}
            $size={size}
            $fullWidth={fullWidth}
            $iconPosition={iconPosition}
            title={tooltip}
            {...getButtonElementProps({
                as,
                href,
                target,
                rel,
                type,
                tabIndex,
                isDisabled: isButtonDisabled,
            })}
            data-testid="testid-button"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            aria-busy={loading || undefined}
            aria-label={ariaLabel}
            aria-labelledby={
                !ariaLabel && children ? `button-content-${id}` : undefined
            }
            $showAnimationOnClick={showAnimationOnClick}
            {...buttonProps}
            {...rest}
        >
            {icon && !loading && (
                <IconSlot icon={icon} color="inherit" size={iconSize} />
            )}
            {loading && (
                <Icon
                    name="loading"
                    color="inherit"
                    size={iconSize}
                    loading={loading}
                />
            )}
            {children && (
                <StyledButtonContent
                    id={`button-content-${id}`}
                    $iconPosition={icon ? iconPosition : false}
                    $variant={variant}
                >
                    {children}
                </StyledButtonContent>
            )}
        </StyledButton>
    );
});

export default withDefaultProps('Button', Button);
