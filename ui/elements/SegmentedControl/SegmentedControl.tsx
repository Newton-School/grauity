import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { Icon } from '../Icon';
import { SEGMENTED_CONTROL_SIZES } from './constants';
import {
    StyledSegment,
    StyledSegmentContent,
    StyledSegmentedControl,
    StyledSegmentIndicator,
    StyledSegmentInput,
    StyledSegmentLabel,
} from './SegmentedControl.styles';
import { SegmentedControlProps } from './types';

const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(
    (props, ref) => {
        const {
            options = [],
            value,
            defaultValue,
            onChange,
            name,
            size = 'medium',
            isFullWidth = false,
            isDisabled = false,
            ariaLabel,
            ...rest
        } = props;
        const fallbackName = useId();
        const [selectedValue, setSelectedValue] = useControllableState(
            value,
            defaultValue ?? options.find((option) => !option.isDisabled)?.value,
            onChange
        );
        const selectedIndex = options.findIndex(
            (option) => option.value === selectedValue
        );

        return (
            <StyledSegmentedControl
                role="radiogroup"
                aria-label={ariaLabel}
                aria-disabled={isDisabled || undefined}
                {...rest}
                ref={ref}
                $size={size}
                $count={options.length || 1}
                $isFullWidth={isFullWidth}
            >
                {selectedIndex >= 0 && (
                    <StyledSegmentIndicator
                        aria-hidden="true"
                        $count={options.length}
                        $index={selectedIndex}
                        $isDisabled={isDisabled}
                    />
                )}
                {options.map((option, index) => {
                    const isSelected = index === selectedIndex;
                    const isOptionDisabled = isDisabled || !!option.isDisabled;

                    return (
                        <StyledSegment
                            key={option.value}
                            $isSelected={isSelected}
                            $isDisabled={isOptionDisabled}
                        >
                            <StyledSegmentInput
                                type="radio"
                                name={name ?? fallbackName}
                                value={option.value}
                                checked={isSelected}
                                disabled={isOptionDisabled}
                                aria-label={option.ariaLabel}
                                onChange={() => setSelectedValue(option.value)}
                            />
                            <StyledSegmentContent $size={size}>
                                {option.icon && (
                                    <Icon
                                        name={option.icon}
                                        size={
                                            SEGMENTED_CONTROL_SIZES[size]
                                                .iconSize
                                        }
                                        color="currentColor"
                                    />
                                )}
                                {option.label && (
                                    <StyledSegmentLabel>
                                        {option.label}
                                    </StyledSegmentLabel>
                                )}
                            </StyledSegmentContent>
                        </StyledSegment>
                    );
                })}
            </StyledSegmentedControl>
        );
    }
);

SegmentedControl.displayName = 'SegmentedControl';

export default SegmentedControl;
