import React, { forwardRef, useId } from 'react';

import Typography from '../Typography';
import {
    StyledProgressBar,
    StyledProgressBarHeader,
    StyledProgressBarValue,
    StyledProgressFill,
    StyledProgressTrack,
} from './ProgressBar.styles';
import { ProgressBarProps } from './types';
import { getProgress } from './utils';

const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
    (props, ref) => {
        const {
            value = 0,
            max = 100,
            label,
            valueText,
            color = 'brand',
            size = 'medium',
            isIndeterminate = false,
            ariaLabel,
            ...rest
        } = props;

        const labelId = useId();
        const { percent, ariaProps } = getProgress(value, max);
        const fillStyle = { transform: `translateX(${percent - 100}%)` };

        return (
            <StyledProgressBar ref={ref} {...rest}>
                {(label || valueText) && (
                    <StyledProgressBarHeader>
                        {label && (
                            <span id={labelId}>
                                <Typography as="span" variant="paragraph-sb-p3">
                                    {label}
                                </Typography>
                            </span>
                        )}
                        {valueText && (
                            <StyledProgressBarValue aria-hidden="true">
                                <Typography
                                    as="span"
                                    variant="paragraph-md-p4"
                                    color="var(--text-emphasis-secondary-default, #5b6271)"
                                >
                                    {valueText}
                                </Typography>
                            </StyledProgressBarValue>
                        )}
                    </StyledProgressBarHeader>
                )}
                <StyledProgressTrack
                    role="progressbar"
                    aria-label={ariaLabel}
                    aria-labelledby={label && !ariaLabel ? labelId : undefined}
                    aria-valuetext={valueText}
                    {...(isIndeterminate ? {} : ariaProps)}
                    $size={size}
                >
                    <StyledProgressFill
                        $color={color}
                        $isIndeterminate={isIndeterminate}
                        style={isIndeterminate ? undefined : fillStyle}
                    />
                </StyledProgressTrack>
            </StyledProgressBar>
        );
    }
);

ProgressBar.displayName = 'ProgressBar';

export default ProgressBar;
