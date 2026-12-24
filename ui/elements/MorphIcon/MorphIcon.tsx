import React, { forwardRef, useRef } from 'react';

import { withDefaultProps } from '../../config';
import { HALF_LINE, MORPH_ICONS } from './constants';
import { StyledMorphIcon } from './MorphIcon.styles';
import { MorphIconProps } from './types';
import { getLine } from './utils';

const MorphIcon = forwardRef<SVGSVGElement, MorphIconProps>((props, ref) => {
    const {
        name,
        size = 20,
        color = 'currentColor',
        strokeWidth = 1.5,
        duration = 300,
        ariaLabel,
        style,
        ...rest
    } = props;

    const angles = useRef<(number | null)[]>([null, null, null]);
    const lines = MORPH_ICONS[name].map((segment, index) =>
        getLine(segment, angles.current[index])
    );
    angles.current = lines.map(({ angle }) => angle);

    return (
        <StyledMorphIcon
            data-slot="morph-icon"
            data-icon={name}
            viewBox="0 0 24 24"
            role={ariaLabel ? 'img' : undefined}
            aria-label={ariaLabel}
            aria-hidden={ariaLabel ? undefined : true}
            {...rest}
            ref={ref}
            width={size}
            height={size}
            strokeWidth={strokeWidth}
            style={{ color, ...style }}
            $duration={duration}
        >
            {lines.map(({ style: lineStyle }, index) => (
                <line
                    key={['first', 'middle', 'last'][index]}
                    x1={-HALF_LINE}
                    x2={HALF_LINE}
                    y1={0}
                    y2={0}
                    style={lineStyle}
                    strokeWidth={
                        name.startsWith('more')
                            ? strokeWidth * 1.8
                            : strokeWidth
                    }
                />
            ))}
        </StyledMorphIcon>
    );
});

MorphIcon.displayName = 'NSMorphIcon';

export default withDefaultProps('MorphIcon', MorphIcon);
