import React, { forwardRef } from 'react';

import {
    StyledCardBody,
    StyledCardFooter,
    StyledCardHeader,
    StyledCardMedia,
} from './Card.styles';
import { useCardSlot } from './config';
import { CardSectionProps } from './types';

export const CardHeader = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => {
        const slot = useCardSlot();

        return (
            <StyledCardHeader ref={ref} {...props} {...slot('header', props)} />
        );
    }
);

CardHeader.displayName = 'NSCard.Header';

export const CardBody = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => {
        const slot = useCardSlot();

        return <StyledCardBody ref={ref} {...props} {...slot('body', props)} />;
    }
);

CardBody.displayName = 'NSCard.Body';

export const CardFooter = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => {
        const slot = useCardSlot();

        return (
            <StyledCardFooter ref={ref} {...props} {...slot('footer', props)} />
        );
    }
);

CardFooter.displayName = 'NSCard.Footer';

export const CardMedia = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => {
        const slot = useCardSlot();

        return (
            <StyledCardMedia ref={ref} {...props} {...slot('media', props)} />
        );
    }
);

CardMedia.displayName = 'NSCard.Media';
