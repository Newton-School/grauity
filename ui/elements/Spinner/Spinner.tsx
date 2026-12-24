import React, { forwardRef } from 'react';

import { withDefaultProps } from '../../config';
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
            data-slot="spinner"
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

Spinner.displayName = 'NSSpinner';

export default withDefaultProps('Spinner', Spinner);
