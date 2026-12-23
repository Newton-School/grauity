import React, { forwardRef, useId } from 'react';

import { Icon } from '../Icon';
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
            children,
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
                {icon && <Icon name={icon} color={iconColor} size={iconSize} />}
                {label}
                {onDismiss && (
                    <StyledChipDismiss
                        id={dismissId}
                        icon="close"
                        ariaLabel="Remove"
                        aria-labelledby={`${dismissId} ${textId}`}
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

export default Chip;
