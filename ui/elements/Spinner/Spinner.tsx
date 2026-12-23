import React, { forwardRef } from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { StyledSpinner, StyledSpinnerRing } from './Spinner.styles';
import { SpinnerProps } from './types';

const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>((props, ref) => {
    const {
        size = 'medium',
        color = 'var(--bg-emphasis-brand-default, #0673f9)',
        label = 'Loading',
        ...rest
    } = props;

    return (
        <StyledSpinner
            ref={ref}
            role={label ? 'status' : undefined}
            aria-hidden={label ? undefined : true}
            $size={size}
            $color={color}
            {...rest}
        >
            <StyledSpinnerRing aria-hidden="true" />
            {label && <VisuallyHidden>{label}</VisuallyHidden>}
        </StyledSpinner>
    );
});

Spinner.displayName = 'Spinner';

export default Spinner;
