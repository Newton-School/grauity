import React, { forwardRef, useEffect, useState } from 'react';

import {
    StyledRangeInput,
    StyledRangeInputContainer,
    StyledRangeSliderSection,
    StyledValuesContainer,
} from './RangeInput.styles';
import { RangeInputProps } from './types';

const RangeInput = forwardRef<HTMLDivElement, RangeInputProps>((props, ref) => {
    const {
        minValue = 0,
        maxValue = 100,
        step = 1,
        value,
        onChange = () => {},
        width = '100%',
        className = '',
        mode = 'range',
        isDisabled = false,
        formatValue,
        ariaLabel,
    } = props;

    const isSingle = mode === 'single';
    const clamp = (number: number) =>
        Math.min(Math.max(number, minValue), maxValue);
    const nextMin = isSingle ? minValue : clamp(value?.min ?? minValue);
    const nextMax = clamp(value?.max ?? maxValue);

    const [thumbs, setThumbs] = useState([nextMin, nextMax]);
    const min = Math.min(...thumbs);
    const max = Math.max(...thumbs);

    useEffect(() => {
        if (nextMin !== min || nextMax !== max) {
            setThumbs([nextMin, nextMax]);
        }
    }, [nextMin, nextMax]);

    const getText = (number: number) =>
        formatValue ? formatValue(number) : `${number}`;

    const getPercent = (number: number) =>
        maxValue === minValue
            ? 0
            : ((number - minValue) / (maxValue - minValue)) * 100;

    const handleChange = (
        index: number,
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const newThumbs = [...thumbs];
        newThumbs[index] = Number(event.target.value);
        setThumbs(newThumbs);
        onChange({ min: Math.min(...newThumbs), max: Math.max(...newThumbs) });
    };

    const renderThumb = (index: number, name: string, label: string) => (
        <StyledRangeInput
            role="slider"
            name={name}
            aria-label={label}
            aria-valuetext={formatValue && getText(thumbs[index])}
            value={thumbs[index]}
            min={minValue}
            max={maxValue}
            step={step}
            disabled={isDisabled}
            onChange={(event) => handleChange(index, event)}
            $minThumb={getPercent(min)}
            $maxThumb={getPercent(max)}
            $isSingle={isSingle}
        />
    );

    const minLabel = `Min value: ${getText(min)}`;
    const maxLabel = `Max value: ${getText(max)}`;
    const isCrossed = thumbs[0] > thumbs[1];

    return (
        <StyledRangeInputContainer
            ref={ref}
            $width={width}
            $isDisabled={isDisabled}
            role="form"
            aria-label={isSingle ? undefined : ariaLabel}
            className={className}
        >
            <StyledValuesContainer>
                {!isSingle && <div>{getText(min)}</div>}
                <div>{getText(max)}</div>
            </StyledValuesContainer>
            <StyledRangeSliderSection>
                {isSingle ? (
                    renderThumb(
                        1,
                        'value',
                        ariaLabel ?? `Value: ${getText(max)}`
                    )
                ) : (
                    <>
                        {renderThumb(0, 'min', isCrossed ? maxLabel : minLabel)}
                        {renderThumb(1, 'max', isCrossed ? minLabel : maxLabel)}
                    </>
                )}
            </StyledRangeSliderSection>
        </StyledRangeInputContainer>
    );
});

export default RangeInput;
