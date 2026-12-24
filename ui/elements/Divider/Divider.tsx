import React, { forwardRef, useId } from 'react';

import { withDefaultProps } from '../../config';
import Typography from '../Typography';
import { StyledDivider } from './Divider.styles';
import { DividerProps } from './types';

const Divider = forwardRef<HTMLDivElement, DividerProps>((props, ref) => {
    const {
        orientation = 'horizontal',
        variant = 'solid',
        label,
        align = 'center',
        color = 'var(--border-subtle-primary-default, #e1e5ea)',
        ...rest
    } = props;
    const labelId = useId();
    const hasLabel = Boolean(label);

    return (
        <StyledDivider
            data-slot="divider"
            ref={ref}
            role="separator"
            aria-orientation={orientation}
            aria-labelledby={
                hasLabel && !rest['aria-label'] ? labelId : undefined
            }
            $orientation={orientation}
            $variant={variant}
            $align={align}
            $color={color}
            $hasLabel={hasLabel}
            {...rest}
        >
            {hasLabel && (
                <span id={labelId}>
                    <Typography
                        as="span"
                        variant="paragraph-md-p4"
                        color="var(--text-emphasis-secondary-default, #5b6271)"
                    >
                        {label}
                    </Typography>
                </span>
            )}
        </StyledDivider>
    );
});

Divider.displayName = 'NSDivider';

export default withDefaultProps('Divider', Divider);
