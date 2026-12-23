import React, { forwardRef, useId } from 'react';

import Typography from '../Typography';
import { StyledDivider } from './Divider.styles';
import { DividerProps } from './types';

const Divider = forwardRef<HTMLDivElement, DividerProps>((props, ref) => {
    const { orientation = 'horizontal', label, ...rest } = props;
    const labelId = useId();
    const hasLabel = Boolean(label);

    return (
        <StyledDivider
            ref={ref}
            role="separator"
            aria-orientation={orientation}
            aria-labelledby={
                hasLabel && !rest['aria-label'] ? labelId : undefined
            }
            $orientation={orientation}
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

Divider.displayName = 'Divider';

export default Divider;
