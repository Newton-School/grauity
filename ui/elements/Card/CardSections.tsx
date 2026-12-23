import React, { forwardRef } from 'react';

import {
    StyledCardBody,
    StyledCardFooter,
    StyledCardHeader,
} from './Card.styles';
import { CardSectionProps } from './types';

export const CardHeader = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => <StyledCardHeader ref={ref} {...props} />
);

CardHeader.displayName = 'Card.Header';

export const CardBody = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => <StyledCardBody ref={ref} {...props} />
);

CardBody.displayName = 'Card.Body';

export const CardFooter = forwardRef<HTMLDivElement, CardSectionProps>(
    (props, ref) => <StyledCardFooter ref={ref} {...props} />
);

CardFooter.displayName = 'Card.Footer';
