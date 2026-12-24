import React from 'react';

import { ComponentColor } from '../../foundations';
import { useEmptyStateSlot } from './config';
import {
    StyledOrbit,
    StyledOrbitBody,
    StyledOrbitCore,
    StyledOrbitPath,
    StyledOrbitRing,
} from './EmptyState.styles';

const BODIES: {
    bodyColor?: ComponentColor;
    size: number;
    x: number;
    y: number;
    turn: number;
}[] = [
    { size: 10, x: -60, y: -22, turn: 22 },
    { bodyColor: 'yellow', size: 7, x: 57, y: 29, turn: 22 },
    { bodyColor: 'neutral', size: 5, x: 92, y: -39, turn: -14 },
];

interface OrbitProps {
    color: ComponentColor;
    children: React.ReactNode;
}

const Orbit = ({ color, children }: OrbitProps) => {
    const slot = useEmptyStateSlot();

    return (
        <StyledOrbit {...slot('orbit')} $color={color}>
            <StyledOrbitRing {...slot('orbitRing')} $diameter={128} />
            <StyledOrbitRing {...slot('orbitRing')} $diameter={200} />
            {BODIES.map(({ bodyColor, size, x, y, turn }) => (
                <StyledOrbitPath key={`${x}`} $turn={turn}>
                    <StyledOrbitBody
                        {...slot('orbitBody')}
                        $color={bodyColor ?? color}
                        $size={size}
                        $x={x}
                        $y={y}
                    />
                </StyledOrbitPath>
            ))}
            <StyledOrbitCore>{children}</StyledOrbitCore>
        </StyledOrbit>
    );
};

export default Orbit;
