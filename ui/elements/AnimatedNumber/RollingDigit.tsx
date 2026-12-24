import React, { useEffect, useRef, useState } from 'react';

import {
    StyledCharacter,
    StyledDigit,
    StyledDigitSizer,
    StyledDigitStrip,
} from './AnimatedNumber.styles';

const DIGITS = Array.from({ length: 10 }, (_, digit) => digit);
const SETTLE_TIME = 80;

interface RollingDigitProps {
    digit: number;
    start?: number;
    isNew: boolean;
    duration: number;
    delay: number;
}

const RollingDigit = ({
    digit,
    start = digit,
    isNew,
    duration,
    delay,
}: RollingDigitProps) => {
    const stripRef = useRef<HTMLSpanElement>(null);
    const [position, setPosition] = useState(start);
    const [isRolling, setIsRolling] = useState(start !== digit);
    const [shouldPopIn, setShouldPopIn] = useState(isNew);

    const changeRolling = (next: boolean) => {
        setIsRolling(next);
        setShouldPopIn(false);
    };

    if (position !== digit && !isRolling) {
        changeRolling(true);
    }

    useEffect(() => {
        if (!isRolling) {
            return undefined;
        }
        stripRef.current?.getBoundingClientRect();
        setPosition(digit);
        const timer = setTimeout(
            () => changeRolling(false),
            duration + delay + SETTLE_TIME
        );
        return () => clearTimeout(timer);
    }, [digit, isRolling]);

    if (!isRolling) {
        return <StyledCharacter $isNew={shouldPopIn} data-character={digit} />;
    }
    return (
        <StyledDigit $isNew={shouldPopIn}>
            <StyledDigitSizer data-character={digit} />
            <StyledDigitStrip
                ref={stripRef}
                $duration={duration}
                $delay={delay}
                style={{ transform: `translateY(${position * -10}%)` }}
            >
                {DIGITS.map((item) => (
                    <span key={item} data-character={item} />
                ))}
            </StyledDigitStrip>
        </StyledDigit>
    );
};

export default RollingDigit;
