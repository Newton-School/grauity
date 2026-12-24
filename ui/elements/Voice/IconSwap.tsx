import React, { useEffect, useRef, useState } from 'react';

import { IconProps, IconSlot, IconValue } from '../Icon';
import { StyledIconSwap, StyledSwapLayer } from './IconSwap.styles';

const LEAVE_TIME = 150;

interface IconSwapProps {
    icon: IconValue;
    swapKey: string | number;
    size?: IconProps['size'];
}

const IconSwap = ({ icon, swapKey, size = '20' }: IconSwapProps) => {
    const shown = useRef({ icon, swapKey, size });
    const hasSwapped = useRef(false);
    const [leaving, setLeaving] = useState<typeof shown.current | null>(null);

    if (shown.current.swapKey !== swapKey) {
        hasSwapped.current = true;
        setLeaving(shown.current);
        shown.current = { icon, swapKey, size };
    }

    useEffect(() => {
        if (!leaving) {
            return undefined;
        }
        const timer = setTimeout(() => setLeaving(null), LEAVE_TIME);
        return () => clearTimeout(timer);
    }, [leaving]);

    return (
        <StyledIconSwap>
            {leaving && (
                <StyledSwapLayer
                    key={`leaving-${leaving.swapKey}`}
                    $state="leaving"
                    aria-hidden="true"
                >
                    <IconSlot
                        icon={leaving.icon}
                        size={leaving.size}
                        color="currentColor"
                    />
                </StyledSwapLayer>
            )}
            <StyledSwapLayer
                key={swapKey}
                $state={hasSwapped.current ? 'entering' : 'still'}
            >
                <IconSlot icon={icon} size={size} color="currentColor" />
            </StyledSwapLayer>
        </StyledIconSwap>
    );
};

export default IconSwap;
