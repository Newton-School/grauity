import { createContext, useContext } from 'react';

interface StatGroupContextValue {
    isJoined: boolean;
    isSynced: boolean;
    position: number | null;
    setPosition: (position: number | null) => void;
}

export const StatGroupContext = createContext<StatGroupContextValue | null>(
    null
);

export const useStatGroup = () => useContext(StatGroupContext);
