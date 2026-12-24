import React, { forwardRef, useEffect, useId, useRef } from 'react';

import { useControllableState } from '../../../hooks';
import { stretchAcross } from '../Glide/stretch';
import { IconSlot } from '../Icon';
import { configureSegmentedControl, useSegmentedControlSlot } from './config';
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
            fullWidth = false,
            isDisabled = false,
            ariaLabel,
            ...rest
        } = props;
        const slot = useSegmentedControlSlot();

        const fallbackName = useId();
        const [selectedValue, setSelectedValue] = useControllableState(
            value,
            defaultValue ?? options.find((option) => !option.isDisabled)?.value,
            onChange
        );
        const selectedIndex = options.findIndex(
            (option) => option.value === selectedValue
        );

        const indicatorRef = useRef<HTMLSpanElement>(null);
        const lastIndex = useRef(selectedIndex);

        useEffect(() => {
            if (indicatorRef.current && lastIndex.current >= 0) {
                stretchAcross(
                    indicatorRef.current,
                    lastIndex.current,
                    selectedIndex
                );
            }
            lastIndex.current = selectedIndex;
        }, [selectedIndex]);

        return (
            <StyledSegmentedControl
                {...slot('root')}
                role="radiogroup"
                aria-label={ariaLabel}
                aria-disabled={isDisabled || undefined}
                {...rest}
                ref={ref}
                $size={size}
                $count={options.length || 1}
                $fullWidth={fullWidth}
            >
                {selectedIndex >= 0 && (
                    <StyledSegmentIndicator
                        {...slot('segmentIndicator')}
                        ref={indicatorRef}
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
                            {...slot('segment')}
                            key={option.value}
                            $isSelected={isSelected}
                            $isDisabled={isOptionDisabled}
                        >
                            <StyledSegmentInput
                                {...slot('segmentInput')}
                                type="radio"
                                name={name ?? fallbackName}
                                value={option.value}
                                checked={isSelected}
                                disabled={isOptionDisabled}
                                aria-label={option.ariaLabel}
                                onChange={() => setSelectedValue(option.value)}
                            />
                            <StyledSegmentContent
                                {...slot('segmentContent')}
                                $size={size}
                            >
                                <IconSlot
                                    icon={option.icon}
                                    size={
                                        SEGMENTED_CONTROL_SIZES[size].iconSize
                                    }
                                    color="currentColor"
                                />
                                {option.label && (
                                    <StyledSegmentLabel
                                        {...slot('segmentLabel')}
                                    >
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

SegmentedControl.displayName = 'NSSegmentedControl';

export default configureSegmentedControl(SegmentedControl);
