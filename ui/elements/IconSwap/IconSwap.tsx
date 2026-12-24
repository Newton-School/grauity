import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { withDefaultProps } from '../../config';
import { MOTION_DURATIONS } from '../../foundations';
import { IconSlot, IconValue } from '../Icon';
import { StyledIconSwap, StyledSwapLayer } from './IconSwap.styles';
import { IconSwapProps } from './types';

const getKey = (icon: IconValue) =>
    typeof icon === 'string' ? icon : String(icon?.key ?? 'node');

const IconSwap = forwardRef<HTMLSpanElement, IconSwapProps>((props, ref) => {
    const {
        icon,
        swapKey = getKey(icon),
        size = '20',
        color = 'currentColor',
        isDrawn = false,
        ...rest
    } = props;

    const shown = useRef({ icon, swapKey, size });
    const [leaving, setLeaving] = useState<typeof shown.current | null>(null);
    const hasSwapped = useRef(false);

    if (shown.current.swapKey !== swapKey) {
        hasSwapped.current = true;
        setLeaving(shown.current);
        shown.current = { icon, swapKey, size };
    }

    useEffect(() => {
        if (!leaving) {
            return undefined;
        }
        const timer = setTimeout(
            () => setLeaving(null),
            MOTION_DURATIONS['150ms']
        );
        return () => clearTimeout(timer);
    }, [leaving]);

    return (
        <StyledIconSwap data-slot="icon-swap" {...rest} ref={ref}>
            {leaving && (
                <StyledSwapLayer
                    key={`leaving-${leaving.swapKey}`}
                    $state="leaving"
                    aria-hidden="true"
                >
                    <IconSlot
                        icon={leaving.icon}
                        size={leaving.size}
                        color={color}
                    />
                </StyledSwapLayer>
            )}
            <StyledSwapLayer
                key={swapKey}
                $state={hasSwapped.current ? 'entering' : 'still'}
            >
                <IconSlot
                    icon={icon}
                    size={size}
                    color={color}
                    isDrawn={isDrawn && hasSwapped.current}
                />
            </StyledSwapLayer>
        </StyledIconSwap>
    );
});

IconSwap.displayName = 'NSIconSwap';

export default withDefaultProps('IconSwap', IconSwap);
