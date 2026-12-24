import React, { forwardRef, useId } from 'react';

import {
    resetPointerTilt,
    trackPointerLight,
    trackPointerTilt,
} from '../../foundations';
import { StyledCard, StyledCardAction } from './Card.styles';
import { CardBody, CardFooter, CardHeader, CardMedia } from './CardSections';
import { configureCard, useCardSlot } from './config';
import { CardProps } from './types';

const CardRoot = forwardRef<HTMLDivElement, CardProps>((props, ref) => {
    const {
        variant = 'outlined',
        padding = '16px',
        onClick,
        href,
        target,
        rel = target === '_blank' ? 'noopener noreferrer' : undefined,
        ariaLabel,
        shouldTiltOnHover = false,
        id,
        children,
        onPointerMove,
        onPointerLeave,
        ...rest
    } = props;
    const slot = useCardSlot();

    const generatedId = useId();
    const isInteractive = Boolean(onClick || href);
    const cardId =
        id ?? (isInteractive && !ariaLabel ? generatedId : undefined);
    const actionProps = {
        onClick,
        'data-card-action': '',
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabel ? undefined : cardId,
    };

    return (
        <StyledCard
            {...slot('root')}
            ref={ref}
            id={cardId}
            $variant={variant}
            $padding={padding}
            $isInteractive={isInteractive}
            $shouldTiltOnHover={shouldTiltOnHover}
            {...rest}
            onPointerMove={(event) => {
                onPointerMove?.(event);
                if (isInteractive) {
                    trackPointerLight(event);
                }
                if (shouldTiltOnHover) {
                    trackPointerTilt(event);
                }
            }}
            onPointerLeave={(event) => {
                onPointerLeave?.(event);
                if (shouldTiltOnHover) {
                    resetPointerTilt(event);
                }
            }}
        >
            {isInteractive &&
                (href ? (
                    <StyledCardAction
                        {...slot('action')}
                        as="a"
                        href={href}
                        target={target}
                        rel={rel}
                        {...actionProps}
                    />
                ) : (
                    <StyledCardAction
                        {...slot('action')}
                        type="button"
                        {...actionProps}
                    />
                ))}
            {children}
        </StyledCard>
    );
});

CardRoot.displayName = 'NSCard';

const Card = Object.assign(configureCard(CardRoot), {
    Header: CardHeader,
    Media: CardMedia,
    Body: CardBody,
    Footer: CardFooter,
});

export default Card;
