import React, { forwardRef, useId } from 'react';

import { StyledCard, StyledCardAction } from './Card.styles';
import { CardBody, CardFooter, CardHeader } from './CardSections';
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
        id,
        children,
        ...rest
    } = props;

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
            ref={ref}
            id={cardId}
            $variant={variant}
            $padding={padding}
            $isInteractive={isInteractive}
            {...rest}
        >
            {isInteractive &&
                (href ? (
                    <StyledCardAction
                        as="a"
                        href={href}
                        target={target}
                        rel={rel}
                        {...actionProps}
                    />
                ) : (
                    <StyledCardAction type="button" {...actionProps} />
                ))}
            {children}
        </StyledCard>
    );
});

CardRoot.displayName = 'Card';

const Card = Object.assign(CardRoot, {
    Header: CardHeader,
    Body: CardBody,
    Footer: CardFooter,
});

export default Card;
