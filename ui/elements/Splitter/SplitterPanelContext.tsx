import React, { createContext, useMemo } from 'react';

import { SplitterPanelState, SplitterVariant } from './types';

interface SplitterPanelContextValue extends SplitterPanelState {
    id?: string;
    variant: SplitterVariant;
}

const SplitterPanelContext = createContext<SplitterPanelContextValue>({
    size: 100,
    isCollapsed: false,
    variant: 'plain',
});

export const SplitterPanelProvider = ({
    id,
    size,
    isCollapsed,
    variant,
    children,
}: SplitterPanelContextValue & { children: React.ReactNode }) => {
    const value = useMemo(
        () => ({ id, size, isCollapsed, variant }),
        [id, size, isCollapsed, variant]
    );

    return (
        <SplitterPanelContext.Provider value={value}>
            {children}
        </SplitterPanelContext.Provider>
    );
};

export default SplitterPanelContext;
