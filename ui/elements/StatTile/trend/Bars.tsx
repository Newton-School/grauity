import React from 'react';

import { toMotionTime } from '../../../foundations';
import { useStatTileSlot } from '../config';
import { TrendShapeProps } from '../types';
import {
    StyledBar,
    StyledBarColumn,
    StyledBars,
    StyledPreviousMark,
} from './Trend.styles';
import { getShare } from './utils';

const Bars = ({
    values,
    previous,
    domain,
    color,
    activeIndex,
    isSigned = false,
}: TrendShapeProps & { isSigned?: boolean }) => {
    const slot = useStatTileSlot();

    const shownIndex = activeIndex ?? (isSigned ? null : values.length - 1);
    const zero = getShare(0, domain);

    return (
        <StyledBars $count={values.length}>
            {values.map((value, index) => {
                const share = getShare(value, domain);
                const isDown = value < 0;
                const signColor = isDown ? 'error' : 'success';
                return (
                    <StyledBarColumn key={`${index + 1}`}>
                        <StyledBar
                            {...slot('bar', {
                                style: {
                                    bottom: `${Math.min(share, zero)}%`,
                                    height: `${Math.abs(share - zero)}%`,
                                    animationDelay: toMotionTime(
                                        (index / values.length) * 300
                                    ),
                                },
                            })}
                            data-active={index === shownIndex || undefined}
                            $color={isSigned ? signColor : color}
                            $isDown={isDown}
                            $isDimmed={
                                shownIndex !== null && index !== shownIndex
                            }
                        />
                        {previous?.[index] !== undefined && (
                            <StyledPreviousMark
                                {...slot('previous', {
                                    style: {
                                        bottom: `${getShare(
                                            previous[index],
                                            domain
                                        )}%`,
                                    },
                                })}
                            />
                        )}
                    </StyledBarColumn>
                );
            })}
        </StyledBars>
    );
};

export default Bars;
