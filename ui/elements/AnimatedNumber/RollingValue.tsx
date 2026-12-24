import React from 'react';

import AnimatedNumber from './AnimatedNumber';

interface RollingValueProps {
    children: React.ReactNode;
    isAnimated?: boolean;
}

const RollingValue = ({ children, isAnimated = true }: RollingValueProps) => {
    const isText = typeof children === 'string' || typeof children === 'number';
    return isAnimated && isText && /\d/.test(String(children)) ? (
        <AnimatedNumber value={String(children)} />
    ) : (
        <span>{children}</span>
    );
};

export default RollingValue;
