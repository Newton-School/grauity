import React, { forwardRef, useId } from 'react';

import { withDefaultProps } from '../../config';
import { IconSlot } from '../Icon';
import {
    StyledChipAction,
    StyledChipDismiss,
    StyledChipDiv,
    StyledChipText,
} from './Chip.styles';
import { ChipProps } from './types';

const Chip = forwardRef<HTMLDivElement, ChipProps>(
    (
        {
            variant = 'brand',
            size = 'medium',
            hasBorder = false,
            icon = null,
            iconSize = '12',
            iconPosition = 'left',
            iconColor = 'inherit',
            textColor = null,
            backgroundColor = null,
            borderColor = null,
            rounded = false,
            style = {},
            className = '',
            onClick,
            onDismiss,
            dismissIcon = 'close',
            dismissLabel,
            children,
            ...rest
        },
        ref
    ) => {
        const id = useId();
        const textId = `chip-text-${id}`;
        const dismissId = `chip-dismiss-${id}`;
        const isDisabled = variant === 'disabled';

        const text = (
            <StyledChipText
                id={onDismiss ? textId : undefined}
                title={typeof children === 'string' ? children : ''}
                className="ns-chip-text"
                $iconPosition={icon ? iconPosition : undefined}
            >
                {children}
            </StyledChipText>
        );

        const label = onClick ? (
            <StyledChipAction
                type="button"
                onClick={onClick}
                disabled={isDisabled}
            >
                {text}
            </StyledChipAction>
        ) : (
            text
        );

        return (
            <StyledChipDiv
                data-slot="chip"
                {...rest}
                ref={ref}
                className={className}
                style={style}
                $variant={variant}
                $size={size}
                $hasBorder={hasBorder}
                $textColor={textColor}
                $backgroundColor={backgroundColor}
                $borderColor={borderColor}
                $rounded={rounded}
                $iconPosition={iconPosition}
                $isInteractive={!!onClick}
            >
                <IconSlot icon={icon} color={iconColor} size={iconSize} />
                {label}
                {onDismiss && (
                    <StyledChipDismiss
                        id={dismissId}
                        icon={dismissIcon}
                        ariaLabel={dismissLabel ?? 'Remove'}
                        aria-labelledby={
                            dismissLabel ? undefined : `${dismissId} ${textId}`
                        }
                        size="extra-small"
                        variant="tertiary"
                        color="neutral"
                        disabled={isDisabled}
                        onClick={onDismiss}
                        $iconPosition={iconPosition}
                    />
                )}
            </StyledChipDiv>
        );
    }
);

export default withDefaultProps('Chip', Chip);
