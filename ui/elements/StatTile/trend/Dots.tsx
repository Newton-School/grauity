import React from 'react';

import { toMotionTime } from '../../../foundations';
import { useStatTileSlot } from '../config';
import { DOT_ROWS } from '../constants';
import { TrendShapeProps } from '../types';
import { StyledBars, StyledDots, StyledDotsFill } from './Trend.styles';
import { getShare } from './utils';

const MIN_DOT_COLUMNS = 28;

const Dots = ({ values, domain, color, activeIndex }: TrendShapeProps) => {
    const slot = useStatTileSlot();

    const dotsPerValue = Math.max(
        1,
        Math.round(MIN_DOT_COLUMNS / values.length)
    );

    return (
        <StyledBars $count={values.length}>
            {values.map((value, index) => {
                const rows = Math.max(
                    value > 0 ? 1 : 0,
                    Math.round((getShare(value, domain) / 100) * DOT_ROWS)
                );
                return (
                    <StyledDots
                        {...slot('dots')}
                        key={`${index + 1}`}
                        $dotsPerValue={dotsPerValue}
                    >
                        <StyledDotsFill
                            data-rows={rows}
                            data-active={index === activeIndex || undefined}
                            style={{
                                clipPath: `inset(${
                                    100 - (rows / DOT_ROWS) * 100
                                }% 0 0 0)`,
                                animationDelay: toMotionTime(
                                    (index / values.length) * 300
                                ),
                            }}
                            $color={color}
                            $dotsPerValue={dotsPerValue}
                            $isDimmed={
                                activeIndex !== null && index !== activeIndex
                            }
                        />
                    </StyledDots>
                );
            })}
        </StyledBars>
    );
};

export default Dots;
