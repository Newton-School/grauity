import React, { forwardRef, useEffect, useRef } from 'react';

import { withDefaultProps } from '../../config';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledAnimatedNumber,
    StyledCharacter,
    StyledCharacters,
} from './AnimatedNumber.styles';
import RollingDigit from './RollingDigit';
import { AnimatedNumberProps } from './types';

const isDigit = (character: string) => /[0-9]/.test(character);

const AnimatedNumber = forwardRef<HTMLSpanElement, AnimatedNumberProps>(
    (props, ref) => {
        const {
            value,
            format,
            locale = 'en-US',
            formatValue,
            prefix = '',
            suffix = '',
            duration = 600,
            stagger = 40,
            shouldAnimateOnMount = false,
            ariaLabel,
            ...rest
        } = props;

        const mountedLength = useRef<number | null>(null);

        const getText = () => {
            if (formatValue) {
                return formatValue(value);
            }
            return typeof value === 'number'
                ? value.toLocaleString(locale, format)
                : value;
        };

        const text = `${prefix}${getText()}${suffix}`;
        const characters = Array.from(text);

        useEffect(() => {
            if (mountedLength.current === null) {
                mountedLength.current = characters.length;
            }
        }, []);

        return (
            <StyledAnimatedNumber
                data-slot="animated-number"
                {...rest}
                ref={ref}
            >
                <VisuallyHidden>{ariaLabel ?? text}</VisuallyHidden>
                <StyledCharacters aria-hidden="true">
                    {characters.map((character, index) => {
                        const place = characters.length - index;
                        const isNew =
                            mountedLength.current !== null &&
                            place > mountedLength.current;

                        if (!isDigit(character)) {
                            return (
                                <StyledCharacter
                                    key={`${place}-${character}`}
                                    $isNew={isNew}
                                    data-character={character}
                                />
                            );
                        }

                        return (
                            <RollingDigit
                                key={`${place}-digit`}
                                digit={Number(character)}
                                start={shouldAnimateOnMount ? 0 : undefined}
                                isNew={isNew}
                                duration={duration}
                                delay={Math.min(place - 1, 6) * stagger}
                            />
                        );
                    })}
                </StyledCharacters>
            </StyledAnimatedNumber>
        );
    }
);

AnimatedNumber.displayName = 'NSAnimatedNumber';

export default withDefaultProps('AnimatedNumber', AnimatedNumber);
