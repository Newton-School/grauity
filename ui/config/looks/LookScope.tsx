import React, { useMemo } from 'react';

import { ConfigContext, useConfig } from '../ConfigContext';
import { Look } from '../types';
import LookRoot from './LookRoot';

interface LookScopeProps {
    look: Look;
    children: React.ReactNode;
}

const LookScope = ({ look, children }: LookScopeProps) => {
    const parent = useConfig();
    const value = useMemo(() => ({ ...parent, look }), [parent, look]);

    return (
        <ConfigContext.Provider value={value}>
            <LookRoot
                as="span"
                look={look}
                style={{ display: 'contents', ...parent.tokens }}
            >
                {children}
            </LookRoot>
        </ConfigContext.Provider>
    );
};

export default LookScope;
